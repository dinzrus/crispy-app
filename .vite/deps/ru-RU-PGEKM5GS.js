import {
  components_en_US_default,
  settings_en_US_default
} from "./chunk-UMGVUJQZ.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/locales/ru-RU.js
var ruRU = {
  audit: {
    operations: {
      createPermissionSet: "Создать набор разрешений",
      assignPermissionSet: "Назначить набор разрешений",
      unassignPermissionSet: "Отменить назначение набора разрешений",
      updatePermissionSet: "Изменить набор разрешений",
      deletePermissionSet: "Удалить набор разрешений"
    }
  },
  sections: {
    pages: "Доступ к страницам",
    page: "Страницы",
    business: "Бизнес-операции",
    administration: "Система и инструменты",
    other: "Прочее"
  },
  options: {
    defaultAndSharing: "Использовать область данных по умолчанию",
    actions: {
      assign: "Управлять назначениями",
      configure: "Настроить",
      read: "Чтение",
      create: "Создание",
      update: "Изменение",
      delete: "Удаление",
      access: "Доступ"
    },
    settingsModules: {
      authorization: "Авторизация"
    },
    pages: {
      all: "Все страницы",
      allDescription: "Разрешить доступ ко всем страницам, включая добавленные позже."
    },
    settings: {
      "permission-sets": "Наборы прав",
      "authentication-settings": "Вход и аутентификация"
    },
    subjectTypes: {
      authenticated: "Все вошедшие пользователи",
      authenticatedDescription: "Применяется ко всем пользователям с действующим сеансом входа.",
      user: "Пользователи"
    },
    recordAccessPolicies: {
      allRecords: "Все записи",
      recordsIOwn: "Мои записи",
      recordsICreated: "Созданные мной записи",
      customFilter: "Пользовательский фильтр",
      customFilterHint: "Выберите записи по пользовательскому условию фильтра."
    }
  }
};
var ru_RU_default = ruRU;

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/locales/ru-RU.js
var ruRU2 = {
  audit: ru_RU_default.audit,
  // The Roles and permissions pages are not translated into this language yet and show in English.
  ...components_en_US_default,
  settings: {
    ...settings_en_US_default,
    unsavedCount_few: settings_en_US_default.unsavedCount_other,
    unsavedCount_many: settings_en_US_default.unsavedCount_other,
    unsavedCountRisky_few: settings_en_US_default.unsavedCountRisky_other,
    unsavedCountRisky_many: settings_en_US_default.unsavedCountRisky_other,
    review: {
      ...settings_en_US_default.review,
      description_few: settings_en_US_default.review.description_other,
      description_many: settings_en_US_default.review.description_other,
      highRisk_few: settings_en_US_default.review.highRisk_other,
      highRisk_many: settings_en_US_default.review.highRisk_other
    },
    members: {
      ...settings_en_US_default.members,
      description_few: settings_en_US_default.members.description_other,
      description_many: settings_en_US_default.members.description_other
    },
    permissionEditor: {
      ...settings_en_US_default.permissionEditor,
      attention_few: settings_en_US_default.permissionEditor.attention_other,
      attention_many: settings_en_US_default.permissionEditor.attention_other,
      confirmDisable_few: settings_en_US_default.permissionEditor.confirmDisable_other,
      confirmDisable_many: settings_en_US_default.permissionEditor.confirmDisable_other,
      noticeScopeReset_few: settings_en_US_default.permissionEditor.noticeScopeReset_other,
      noticeScopeReset_many: settings_en_US_default.permissionEditor.noticeScopeReset_other,
      noticeTurnOnFirst_few: settings_en_US_default.permissionEditor.noticeTurnOnFirst_other,
      noticeTurnOnFirst_many: settings_en_US_default.permissionEditor.noticeTurnOnFirst_other,
      noticeManagedRequirement_few: settings_en_US_default.permissionEditor.noticeManagedRequirement_other,
      noticeManagedRequirement_many: settings_en_US_default.permissionEditor.noticeManagedRequirement_other,
      noticeManagedDependent_few: settings_en_US_default.permissionEditor.noticeManagedDependent_other,
      noticeManagedDependent_many: settings_en_US_default.permissionEditor.noticeManagedDependent_other,
      tabChanges_few: settings_en_US_default.permissionEditor.tabChanges_other,
      tabChanges_many: settings_en_US_default.permissionEditor.tabChanges_other
    }
  },
  permissionSets: {
    builtIn: {
      root: "Системный администратор",
      member: "Участник"
    }
  },
  sections: {
    pages: "Доступ к страницам",
    page: "Страницы",
    business: "Бизнес-операции",
    administration: "Система и инструменты",
    other: "Прочее"
  },
  options: {
    defaultAndSharing: "Использовать область данных по умолчанию",
    actions: {
      assign: "Управлять назначениями",
      configure: "Настроить",
      read: "Чтение",
      create: "Создание",
      update: "Изменение",
      delete: "Удаление",
      access: "Доступ"
    },
    settingsModules: {
      authorization: "Авторизация"
    },
    pages: {
      all: "Все страницы",
      allDescription: "Разрешить доступ ко всем страницам, включая добавленные позже."
    },
    settings: {
      "permission-sets": "Наборы прав",
      "authentication-settings": "Вход и аутентификация"
    },
    subjectTypes: {
      authenticated: "Все вошедшие пользователи",
      authenticatedDescription: "Применяется ко всем пользователям с действующим сеансом входа.",
      user: "Пользователи"
    },
    recordAccessPolicies: {
      allRecords: "Все записи",
      recordsIOwn: "Мои записи",
      recordsICreated: "Созданные мной записи",
      customFilter: "Пользовательский фильтр",
      customFilterHint: "Выберите записи по пользовательскому условию фильтра."
    }
  }
};
var ru_RU_default2 = ruRU2;
export {
  ru_RU_default2 as default
};
//# sourceMappingURL=ru-RU-PGEKM5GS.js.map
