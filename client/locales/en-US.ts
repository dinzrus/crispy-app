import fileUi from '../extensions/nocobase-file-component-ui/locales/en-US.js';
import type { LocaleResource } from '@nocobase/i18n';

import systemEnUS from './system/en-US.js';

const enUS = {
  // The template's own copy: the shell, the sign-in pages, shared components and the homepage. Keep it in
  // `./system/` so a template upgrade can replace it without touching the application's copy below.
  ...systemEnUS,
  ...fileUi,
  // The application's copy goes here, one group per feature. A shared group such as `navigation` is extended by
  // spreading the system one first, `navigation: { ...systemEnUS.navigation, orders: 'Orders' }`, since a group
  // written here replaces the system group of the same name rather than merging with it.
  navigation: {
    ...systemEnUS.navigation,
    expenses: 'Expenses',
    reports: 'Reports',
  },
  // The restaurant's own name replaces the template's brand copy, which a template upgrade would otherwise restore.
  app: { ...systemEnUS.app, title: 'Crispy Chicken & Balbacua' },
  'navigation.brandHome': 'Crispy Chicken & Balbacua home',
  'navigation.brandApps': 'Crispy Chicken & Balbacua applications',
  // The sign-in page's brand copy is flat keys in the template; spread the system copy first so the rest survives.
  ...{
    'auth.platform': 'Kitchen operations',
    'auth.frontend': 'The expense book',
    'auth.frontendDescription': 'Purchases, receipts and totals, in one place.',
    'auth.marketingTitleFirst': 'Every peso, counted.',
    'auth.marketingDescription':
      'The expense book for our kitchen: every purchase, its receipt, and what it cost.',
    'auth.foundation': 'Restaurant operations',
    'auth.foundationDescription':
      'Purchases, vendors and receipts, kept in one ledger.',
    'auth.marketingFooter': 'Cooked with care. Counted to the peso.',
  },
  // The sidebar footer: the template's framework attribution does not describe this restaurant's app.
  shell: {
    ...systemEnUS.shell,
    brandPartnership: 'Crispy Chicken & Balbacua',
    buildReliableSystems: 'Expense book for the kitchen',
  },
  // Shared wording this application adds to the template's groups.
  actions: { ...systemEnUS.actions, signInAgain: 'Sign in again' },
  status: { sessionExpired: 'Your session has ended.' },
  expenses: {
    title: 'Expenses',
    section: 'Restaurant',
    description:
      'Every purchase for Crispy and Balbacua, with the running total for the month you are looking at.',
    createAction: 'Add expense',
    exportAction: 'Export CSV',
    createTitle: 'Add an expense',
    editTitle: 'Edit expense',
    formDescription: 'What was bought, for how much, and when.',
    totalLabel: 'Total for the shown expenses',
    countLabel: '{{count}} expenses',
    search: 'Search title, vendor or invoice no.',
    filterCategory: 'Category',
    filterDate: 'Date',
    allCategories: 'All categories',
    dateRange: {
      any: 'Any date',
      to: '{{from}} – {{to}}',
      since: 'Since {{date}}',
      until: 'Until {{date}}',
      clear: 'Clear dates',
      mode: 'How to pick a date',
      mode_day: 'Single day',
      mode_range: 'Date range',
      hint: 'Pick one day, or pick two to set a range.',
    },
    datePresets: {
      today: 'Today',
      last7Days: 'Last 7 days',
      thisMonth: 'This month',
      lastMonth: 'Last month',
      thisYear: 'This year',
    },
    clearFilters: 'Clear filters',
    noResults: 'No expense matches these filters.',
    emptyTitle: 'No expenses yet',
    empty: 'Add the first purchase to start this month’s book.',
    actions: 'Actions',
    actionsFor: 'Actions for {{title}}',
    editAction: 'Edit',
    deleteAction: 'Delete',
    deleteTitle: 'Delete “{{title}}”?',
    deleteHint: 'The expense is removed from the book for everyone.',
    deleteConfirm: 'Delete',
    deleting: 'Deleting…',
    deleted: 'Deleted “{{title}}”.',
    alreadyDeleted: '“{{title}}” was already deleted.',
    deleteFailed: 'Unable to delete this expense. Try again.',
    createSuccess: 'Added “{{title}}”.',
    editSuccess: 'Saved “{{title}}”.',
    forbidden: 'You do not have access to the expense book.',
    requestFailed: 'Something went wrong. Try again.',
    notFound: 'This expense no longer exists.',
    sessionExpired: 'Your session has ended. Sign in again to continue.',
    signIn: 'Sign in',
    retry: 'Retry',
    cancel: 'Cancel',
    save: 'Save',
    saving: 'Saving…',
    create: 'Add expense',
    creating: 'Adding…',
    refreshing: 'Refreshing…',
    pageOf: 'Page {{page}} of {{pages}}',
    fields: {
      title: 'Title',
      category: 'Category',
      amount: 'Amount',
      spentOn: 'Date',
      vendor: 'Vendor',
      invoiceNumber: 'Invoice no.',
      notes: 'Notes',
    },
    placeholders: {
      title: 'For example: pork belly for the week',
      amount: '0.00',
      vendor: 'Where it was bought',
      invoiceNumber: 'Number on the receipt',
      notes: 'Anything worth remembering',
    },
    validation: {
      titleRequired: 'Enter a title.',
      titleTooLong: 'Use at most 120 characters.',
      amountRequired: 'Enter the amount.',
      amountInvalid: 'Enter a positive amount with at most two decimals.',
      spentOnRequired: 'Pick the date of the purchase.',
      vendorTooLong: 'Use at most 120 characters.',
      invoiceNumberTooLong: 'Use at most 64 characters.',
      notesTooLong: 'Use at most 2000 characters.',
    },
    permissions: {
      view: 'Read the expense book.',
      create: 'Add an expense.',
      edit: 'Change an existing expense.',
      delete: 'Remove an expense from the book.',
    },
    categories: {
      ingredients: 'Ingredients',
      supplies: 'Supplies',
      utilities: 'Utilities',
      rent: 'Rent',
      payroll: 'Payroll',
      transport: 'Transport',
      equipment: 'Equipment',
      marketing: 'Marketing',
      other: 'Other',
    },
  },
  reports: {
    title: 'Reports',
    section: 'Restaurant',
    description:
      'Where the money went, month by month and vendor by vendor, ready to export.',
    tabs: {
      category: 'By category',
      month: 'By month',
      vendor: 'By vendor',
      ledger: 'Ledger',
    },
    search: 'Search title, vendor or invoice no.',
    filterCategory: 'Category',
    filterDate: 'Date',
    allCategories: 'All categories',
    allTime: 'All time',
    exportAction: 'Export report',
    exportLedgerAction: 'Export ledger',
    columns: {
      category: 'Category',
      month: 'Month',
      vendor: 'Vendor',
      count: 'Expenses',
      total: 'Total',
      share: 'Share',
    },
    kpi: {
      total: 'Total spent',
      count: 'Expenses',
      average: 'Average expense',
      topCategory: 'Top category',
      topVendor: 'Top vendor',
      biggestMonth: 'Biggest month',
      period: 'Period',
    },
    summary: {
      category: '{{count}} categories',
      month: '{{count}} months',
      vendor: '{{count}} vendors',
      ledger: '{{count}} expenses',
    },
    chart: {
      title: 'Spending chart',
      aria: 'Chart of spending for the current report.',
      category: 'Each category’s share of the book.',
      month: 'Monthly spending, last 12 months.',
      vendor: 'Top 10 vendors by spend.',
    },
    noVendor: 'No vendor',
    empty: 'No expenses in this period.',
    filteredEmpty: 'No expenses match these filters.',
    forbidden: 'You do not have access to the expense book.',
  },
};

/**
 * The shape every locale of this application follows, derived from the English wording above.
 *
 * Anything a plugin does not translate falls back to this namespace, so a term defined here is reused everywhere
 * without each plugin repeating it.
 */
export type AppResource = LocaleResource<typeof enUS>;

export default enUS;
