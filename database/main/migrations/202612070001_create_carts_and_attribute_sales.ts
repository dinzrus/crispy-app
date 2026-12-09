import { defineMigration, type MigrationDefinition } from '@nocobase/db';

/**
 * Food carts as sellable units, and sales attributed to one.
 *
 * A cart is a physical unit the business sends out ("Cart 1", "Cart A"). It carries the people responsible for it —
 * an owner and, when it has one, a driver — because a cart's takings are reviewed per person as well as per day.
 *
 * This migration also converts `sales` from a channel word to a cart reference:
 *  - `cartId` is added, existing rows are pointed at a cart created for them (one per former channel, so this
 *    installation keeps its figures instead of losing rows it cannot attribute), and
 *  - `channel` is dropped and the day-and-channel key is replaced by day-and-cart.
 *
 * `sales` was created in `202612060001`, which this installation has already run, so the change lands as new history
 * rather than by editing that file.
 */
const migration: MigrationDefinition = defineMigration({
  name: '202612070001_create_carts_and_attribute_sales',

  async up({ builder, query }) {
    await builder.createCollection('carts', (collection) => {
      collection.string('id', { length: 36 }).notNull();
      /** Short label the crew uses: "1", "A". Unique, because two carts with one label cannot be told apart. */
      collection.string('code', { length: 16 }).notNull();
      collection.string('name', { length: 80 }).notNull();
      /** The person who owns the cart. A name, not an account: not every driver signs in here. */
      collection.string('owner', { length: 120 }).nullable();
      collection.string('driver', { length: 120 }).nullable();
      /** `active` carts are offered for new sales; `inactive` ones stay readable with their history. */
      collection.string('status', { length: 16 }).notNull();
      collection.date('startedOn').nullable();
      collection.text('notes').nullable();
      collection.string('createdById', { length: 64 }).nullable();
      collection.datetimeTz('createdAt').notNull();
      collection.datetimeTz('updatedAt').notNull();

      collection.primary('id', { name: 'pk_carts' });
      collection.unique('code', { name: 'uq_carts_code' });
      collection.index('status', { name: 'ix_carts_status' });
    });

    await builder.alterCollection('sales', (collection) => {
      collection.string('cartId', { length: 36 }).nullable();
    });

    // Keep this installation's existing figures: one cart per former channel, so every row still has a unit.
    const channels = await query
      .selectFrom('sales')
      .select('channel')
      .distinct()
      .execute<{ channel: string | null }>();
    const now = new Date().toISOString();
    for (const row of channels) {
      const channel = row.channel ?? 'unassigned';
      const cartId = `legacy-${channel}`;
      await query
        .insertInto('carts')
        .values({
          id: cartId,
          code: channel.slice(0, 16),
          name: `Former ${channel.replaceAll('_', ' ')}`,
          owner: null,
          driver: null,
          status: 'inactive',
          startedOn: null,
          notes: 'Created when sales moved from channels to carts.',
          createdById: null,
          createdAt: now,
          updatedAt: now,
        })
        .execute();
      await query
        .updateTable('sales')
        .set({ cartId })
        .where('channel', '=', channel)
        .execute();
    }

    // The old key is a unique *constraint* (`unique()` registers one, not an index), and dropping only its index would
    // leave the constraint behind: SQLite rebuilds the table for `dropField('channel')` and would then re-create the
    // key from the surviving `soldOn` alone — which two rows of any busy day violate. Dropping the constraint in its
    // own step, before the rebuild, is what removes it.
    await builder.alterCollection('sales', (collection) => {
      collection.dropConstraint('uq_sales_day_channel');
    });
    await builder.alterCollection('sales', (collection) => {
      collection.dropField('channel');
    });
    await builder.alterCollection('sales', (collection) => {
      collection.alterField('cartId', {
        type: 'string',
        length: 36,
        nullable: false,
      });
    });
    await builder.alterCollection('sales', (collection) => {
      collection.unique(['soldOn', 'cartId'], { name: 'uq_sales_day_cart' });
      collection.index('cartId', { name: 'ix_sales_cart' });
    });
  },

  async down({ builder, query }) {
    // Put the channel back with the value each cart's former channel implies, then undo the cart reference.
    await builder.alterCollection('sales', (collection) => {
      collection.string('channel', { length: 32 }).nullable();
      collection.dropConstraint('uq_sales_day_cart');
      collection.dropIndex('ix_sales_cart');
      // `paymentMethod` is rebuilt with `channel` below: re-adding one index only appends it, and a rollback has to
      // restore the schema it found, not merely an equivalent one.
      collection.dropIndex('ix_sales_payment_method');
    });
    // Each legacy cart carries its former channel in its id; anything else falls back to the channel every row had
    // when carts did not exist. Read-then-write keeps this explicit rather than leaning on SQL string functions.
    const rows = await query
      .selectFrom('sales')
      .select(['id', 'cartId'])
      .execute<{ id: string; cartId: string | null }>();
    for (const row of rows) {
      const cartId = row.cartId ?? '';
      const channel = cartId.startsWith('legacy-')
        ? cartId.slice('legacy-'.length)
        : 'dine_in';
      await query
        .updateTable('sales')
        .set({ channel })
        .where('id', '=', row.id)
        .execute();
    }
    await builder.alterCollection('sales', (collection) => {
      collection.alterField('channel', {
        type: 'string',
        length: 32,
        nullable: false,
      });
      collection.dropField('cartId');
    });
    await builder.alterCollection('sales', (collection) => {
      collection.unique(['soldOn', 'channel'], { name: 'uq_sales_day_channel' });
      collection.index('channel', { name: 'ix_sales_channel' });
      collection.index('paymentMethod', { name: 'ix_sales_payment_method' });
    });
    await builder.dropCollection('carts');
  },
});

export default migration;
