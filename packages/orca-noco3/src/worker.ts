// The app's Orca command. A worker because a command that starts a dev server has to reach Orca's host
// API (workspace.list, terminal.create, terminal.list, terminal.close), which only a worker can call.
import type { OrcaWorkerApi } from 'orca/worker'

/** The workspace this plugin drives: the checkout that contains it (the plugin lives in `packages/`). */
const WORKSPACE_SUFFIX = '/Noco3'
const APP_URL = 'http://127.0.0.1:13000/main/'
const HEALTH_URL = 'http://127.0.0.1:13000/main/api/healthz'
const TERMINAL_TITLE = 'NocoBase · dev'
const DEV_COMMAND = 'pnpm dev'

type WorkspaceRow = { id: string; kind: 'worktree' | 'folder'; name: string; path: string }

/** Whether something answers the app's health probe. Injectable so the command's branches are testable. */
export type HealthProbe = () => Promise<boolean>

/** The workspace to drive: the checkout that owns this plugin, matched by its path. */
async function appWorkspace(orca: OrcaWorkerApi): Promise<WorkspaceRow> {
  const { workspaces } = await orca.host.call('workspace.list', {})
  const match = workspaces.find((row) =>
    row.path.replace(/\/+$/, '').endsWith(WORKSPACE_SUFFIX),
  )
  if (!match) {
    throw Object.assign(
      new Error(`No Orca workspace is open at a path ending in ${WORKSPACE_SUFFIX}.`),
      { code: 'not_permitted' },
    )
  }
  return match as WorkspaceRow
}

/** The real probe: a short-timeout request to the app's own health route. */
async function isServing(): Promise<boolean> {
  try {
    const response = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(2000) })
    return response.ok
  } catch {
    return false
  }
}

/**
 * Registers the commands. `probe` defaults to the real health request; a test passes its own so both the
 * running and not-running branches are exercised without a live server.
 */
export function activateWith(orca: OrcaWorkerApi, probe: HealthProbe): void {
  orca.commands.register('noco3.start', async () => {
    const workspace = await appWorkspace(orca)
    if (await probe()) {
      await orca.host.call('notifications.show', {
        title: 'NocoBase is already running',
        body: APP_URL,
      })
      return `Already running: ${APP_URL}`
    }
    // Reuse the dev terminal when a previous run left it there, rather than stacking duplicates.
    const { terminals } = await orca.host.call('terminal.list', {
      workspaceId: workspace.id,
    })
    const existing = terminals.find((row) => row.title === TERMINAL_TITLE)
    if (existing) {
      await orca.host.call('terminal.sendText', {
        terminalId: existing.id,
        text: DEV_COMMAND,
        enter: true,
      })
      return `Restarted in the existing “${TERMINAL_TITLE}” terminal. ${APP_URL}`
    }
    const { terminalId } = await orca.host.call('terminal.create', {
      workspaceId: workspace.id,
      title: TERMINAL_TITLE,
      command: DEV_COMMAND,
    })
    await orca.host.call('notifications.show', {
      title: 'Starting NocoBase',
      body: `The dev server opens at ${APP_URL} once it is ready.`,
    })
    return `Started in terminal ${terminalId}. It prints its Local: URL when ready; usually ${APP_URL}`
  })

  orca.commands.register('noco3.status', async () => {
    const serving = await probe()
    return serving
      ? `Running: ${APP_URL}`
      : 'Not running. Run “NocoBase: Start the app”.'
  })

  orca.commands.register('noco3.stop', async () => {
    const workspace = await appWorkspace(orca)
    const { terminals } = await orca.host.call('terminal.list', {
      workspaceId: workspace.id,
    })
    const targets = terminals.filter((row) => row.title === TERMINAL_TITLE)
    if (targets.length === 0) return 'No dev terminal to stop.'
    for (const terminal of targets) {
      // `terminal.close` refuses a terminal this plugin did not open; the error says which.
      await orca.host.call('terminal.close', { terminalId: terminal.id })
    }
    return `Stopped ${targets.length} dev terminal${targets.length === 1 ? '' : 's'}.`
  })
}

export default function activate(orca: OrcaWorkerApi): void {
  activateWith(orca, isServing)
}
