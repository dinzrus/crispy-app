import type { Application } from '@nocobase/app-server/application';
import {
  authenticationToken,
  type AuthEnv,
} from '@nocobase/app-plugin-authentication';
import {
  authorizationToken,
  type AuthorizationEnv,
} from '@nocobase/app-plugin-authorization/server';
import type { AuthorizationContext } from '@nocobase/authorization/core';
import { databaseManagerToken, type RepositoryPolicy } from '@nocobase/db';
import {
  ApiError,
  apiErrorHandler,
  apiErrorResponse,
  apiErrorResponses,
  apiValidator,
  dataResponse,
  defineApiRoutes,
  describeRoute,
  executeIdempotentMutation,
  listResponse,
} from '@nocobase/app-server/router';
import { Hono } from 'hono';
import { z } from 'zod';

import { CARTS_RESOURCE, type Cart as CartRow } from '../cart-resources.js';
import { CART_STATUSES, CartsService } from '../providers/carts.js';
import { csvDocument } from '../csv.js';

const Cart = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  owner: z.string().nullable(),
  driver: z.string().nullable(),
  status: z.enum(CART_STATUSES),
  startedOn: z.string().nullable(),
  notes: z.string().nullable(),
  createdById: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
const ListMeta = z.object({
  page: z.number().int(),
  pageSize: z.number().int(),
  total: z.number().int(),
});
const Params = z.object({ cartId: z.string().min(1).max(64) });
const ListQuery = z.object({
  q: z.string().trim().max(120).optional(),
  status: z.enum(CART_STATUSES).optional(),
  sort: z.enum(['code', 'name']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(200).optional(),
});
const Input = z.strictObject({
  code: z.string().trim().min(1).max(16),
  name: z.string().trim().min(1).max(80),
  owner: z.string().trim().max(120).nullable(),
  driver: z.string().trim().max(120).nullable(),
  status: z.enum(CART_STATUSES),
  startedOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/u)
    .nullable(),
  notes: z.string().max(2000).nullable(),
});
const Header = z.object({ 'idempotency-key': z.string().min(1) });

type CartAction = 'view' | 'create' | 'edit' | 'delete';

const DENIED: Readonly<Record<CartAction, string>> = {
  view: 'Viewing carts is not allowed.',
  create: 'Adding carts is not allowed.',
  edit: 'Editing carts is not allowed.',
  delete: 'Deleting carts is not allowed.',
};

async function authorizeCart(
  authz: AuthorizationContext,
  action: CartAction,
): Promise<RepositoryPolicy> {
  const decision = await authz.authorize({
    resource: { type: 'composite', id: CARTS_RESOURCE },
    action,
  });
  const cartsPolicy = decision.conditions?.database?.carts;
  if (decision.effect === 'deny' || !cartsPolicy)
    throw new ApiError({
      status: 'PERMISSION_DENIED',
      reason: `CARTS_${action.toUpperCase()}_DENIED`,
      domain: 'carts',
      message: DENIED[action],
    });
  return cartsPolicy;
}

/** The carts the business runs, with who owns and drives each. */
export const cartsRoutes = defineApiRoutes((app: Application) => {
  const router = new Hono<AuthEnv & AuthorizationEnv>();
  router.onError(apiErrorHandler);
  if (!app.container.has(databaseManagerToken)) {
    router.all('*', describeRoute({ hide: true }), (c) =>
      apiErrorHandler(
        new ApiError({
          status: 'UNAVAILABLE',
          reason: 'DATABASE_UNAVAILABLE',
          domain: 'carts',
          message: 'The database is unavailable.',
        }),
        c,
      ),
    );
    return new Hono().route('/carts', router);
  }
  const connection = app.container.resolve(databaseManagerToken).connection();
  const service = new CartsService(connection);
  const auth = app.container.resolve(authenticationToken);
  const authz = app.container.resolve(authorizationToken);

  router.use('*', auth.required(), authz.middleware());

  router.get(
    '/',
    describeRoute({
      tags: ['Carts'],
      summary: 'List carts',
      operationId: 'cartsList',
      description:
        'Requires the Carts View action. Ordered by code. `status=active` lists what a new sale may use.',
      responses: { 200: listResponse(Cart, ListMeta), ...apiErrorResponses },
    }),
    apiValidator('query', ListQuery),
    async (c) =>
      c.json(
        await service.list(
          c.req.valid('query'),
          await authorizeCart(c.get('authz'), 'view'),
        ),
      ),
  );

  router.get(
    '/export',
    describeRoute({
      tags: ['Carts'],
      summary: 'Export carts as CSV',
      operationId: 'cartsExport',
      description:
        'Requires the Carts View action. Returns `text/csv`, one row per cart.',
      responses: {
        200: {
          description: 'The carts as CSV.',
          content: { 'text/csv': { schema: { type: 'string' } } },
        },
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', ListQuery),
    async (c) => {
      const query = c.req.valid('query');
      const { data } = await service.list(
        { ...query, pageSize: 200 },
        await authorizeCart(c.get('authz'), 'view'),
      );
      c.header('content-type', 'text/csv; charset=utf-8');
      c.header('content-disposition', 'attachment; filename="carts.csv"');
      return c.body(`\uFEFF${toCsv(data)}`, 200);
    },
  );

  router.get(
    '/:cartId',
    describeRoute({
      tags: ['Carts'],
      summary: 'Read a cart',
      operationId: 'cartsGet',
      responses: {
        200: dataResponse(Cart),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    async (c) =>
      c.json({
        data: await service.get(
          c.req.valid('param').cartId,
          await authorizeCart(c.get('authz'), 'view'),
        ),
      }),
  );

  router.post(
    '/',
    describeRoute({
      tags: ['Carts'],
      summary: 'Add a cart',
      operationId: 'cartsCreate',
      description:
        'Requires the Carts Create action and an Idempotency-Key. A duplicate code answers 409 `CART_CODE_TAKEN`.',
      responses: {
        201: dataResponse(Cart),
        ...apiErrorResponses,
        409: apiErrorResponse(409),
      },
    }),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const input = c.req.valid('json');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: 'carts/create',
        input,
        authorize: async () => {
          await authorizeCart(c.get('authz'), 'create');
        },
        authorizeReplay: async () => {
          await authorizeCart(c.get('authz'), 'create');
        },
        execute: async (transaction) =>
          new CartsService(transaction).create(
            input,
            await authorizeCart(c.get('authz'), 'create'),
            c.get('auth')!.user.id,
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data }, 201);
    },
  );

  router.patch(
    '/:cartId',
    describeRoute({
      tags: ['Carts'],
      summary: 'Edit a cart',
      operationId: 'cartsUpdate',
      description:
        'Requires the Carts Edit action and an Idempotency-Key. This is how a driver or owner changes hands.',
      responses: {
        200: dataResponse(Cart),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
        409: apiErrorResponse(409),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const { cartId } = c.req.valid('param');
      const input = c.req.valid('json');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `carts/${cartId}/update`,
        input,
        authorize: async () => {
          await authorizeCart(c.get('authz'), 'edit');
        },
        authorizeReplay: async () => {
          await authorizeCart(c.get('authz'), 'edit');
        },
        execute: async (transaction) =>
          new CartsService(transaction).update(
            cartId,
            input,
            await authorizeCart(c.get('authz'), 'edit'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  router.delete(
    '/:cartId',
    describeRoute({
      tags: ['Carts'],
      summary: 'Delete a cart',
      operationId: 'cartsDelete',
      description:
        'Requires the Carts Delete action and an Idempotency-Key. A cart with sales answers 400 `CART_HAS_SALES`; set it inactive instead.',
      responses: {
        200: dataResponse(z.object({ id: z.string() })),
        ...apiErrorResponses,
        400: apiErrorResponse(400),
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    async (c) => {
      const { cartId } = c.req.valid('param');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `carts/${cartId}/delete`,
        input: { id: cartId },
        authorize: async () => {
          await authorizeCart(c.get('authz'), 'delete');
        },
        authorizeReplay: async () => {
          await authorizeCart(c.get('authz'), 'delete');
        },
        execute: async (transaction) =>
          new CartsService(transaction).remove(
            cartId,
            await authorizeCart(c.get('authz'), 'delete'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  return new Hono().route('/carts', router);
});

function toCsv(rows: readonly CartRow[]): string {
  return csvDocument(
    ['Code', 'Name', 'Owner', 'Driver', 'Status', 'Started', 'Notes'],
    rows.map((row) => [
      row.code,
      row.name,
      row.owner,
      row.driver,
      row.status,
      row.startedOn,
      row.notes,
    ]),
  );
}
