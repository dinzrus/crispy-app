// Runs the three commands against Orca's stand-in host: the same refusals, the same capability checks.
import { assert, mockHost, mountWorker, test } from 'orca/testing'
import { activateWith } from './worker'

const workspace = {
  id: 'ws-noco3',
  kind: 'worktree' as const,
  name: 'master',
  path: '/Users/russeldinoy/orca/projects/Noco3',
  branch: 'refs/heads/master',
  hostId: 'local' as string | null,
}

const host = (overrides: Record<string, unknown> = {}) =>
  mockHost({
    results: {
      'workspace.list': { workspaces: [workspace], truncated: false },
      'terminal.list': { terminals: [], truncated: false },
      'terminal.create': { terminalId: 'term-1' },
      'terminal.sendText': { accepted: true },
      'terminal.close': { closed: true },
      'notifications.show': { delivered: true },
      ...overrides,
    },
  })

/** The worker, with the health probe a test decides. */
const workerWith = (serving: boolean) => ({
  default: (orca: Parameters<typeof activateWith>[0]) =>
    activateWith(orca, async () => serving),
})

test('starts the dev server in a new terminal of this workspace', async () => {
  const mocked = host()
  const app = await mountWorker(workerWith(false), { host: mocked })

  const result = await app.command('noco3.start')

  assert.ok(String(result).includes('term-1'))
  const create = mocked.callsOf('terminal.create') as {
    workspaceId: string
    command: string
  }[]
  assert.equal(create.length, 1)
  assert.equal(create[0]?.workspaceId, 'ws-noco3')
  assert.equal(create[0]?.command, 'pnpm dev')
  assert.equal(mocked.callsOf('notifications.show').length, 1)
  assert.deepEqual(mocked.refusals, [])
})

test('says it is already running instead of starting a second server', async () => {
  const mocked = host()
  const app = await mountWorker(workerWith(true), { host: mocked })

  const result = await app.command('noco3.start')

  assert.ok(String(result).includes('Already running'))
  assert.deepEqual(mocked.callsOf('terminal.create'), [])
})

test('reuses the dev terminal instead of stacking a second one', async () => {
  const mocked = host({
    'terminal.list': {
      terminals: [{ id: 'term-old', title: 'NocoBase · dev' }],
      truncated: false,
    },
  })
  const app = await mountWorker(workerWith(false), { host: mocked })

  await app.command('noco3.start')

  assert.deepEqual(mocked.callsOf('terminal.create'), [])
  assert.deepEqual(mocked.callsOf('terminal.sendText'), [
    { terminalId: 'term-old', text: 'pnpm dev', enter: true },
  ])
})

test('stops every dev terminal it can see', async () => {
  const mocked = host({
    'terminal.list': {
      terminals: [
        { id: 'term-a', title: 'NocoBase · dev' },
        { id: 'term-b', title: 'unrelated shell' },
      ],
      truncated: false,
    },
  })
  const app = await mountWorker(workerWith(false), { host: mocked })

  const result = await app.command('noco3.stop')

  assert.ok(String(result).includes('Stopped 1 dev terminal'))
  assert.deepEqual(mocked.callsOf('terminal.close'), [{ terminalId: 'term-a' }])
})

test('status reports what the probe found', async () => {
  for (const [serving, expected] of [
    [true, 'Running'],
    [false, 'Not running'],
  ] as const) {
    const app = await mountWorker(workerWith(serving), { host: host() })
    assert.ok(String(await app.command('noco3.status')).includes(expected))
  }
})

test('refuses to act when no workspace matches the checkout', async () => {
  const mocked = host({ 'workspace.list': { workspaces: [], truncated: false } })
  const app = await mountWorker(workerWith(false), { host: mocked })

  let message = ''
  try {
    await app.command('noco3.start')
  } catch (error) {
    message = error instanceof Error ? error.message : String(error)
  }
  assert.match(message, /No Orca workspace/u)
  assert.deepEqual(mocked.callsOf('terminal.create'), [])
})
