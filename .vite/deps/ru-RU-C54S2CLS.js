import {
  withPluralForms
} from "./chunk-HHBESA3G.js";
import {
  en_US_default
} from "./chunk-F6L64VRL.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/locales/ru-RU.js
var ruRU = {
  audit: {
    operations: {
      signIn: "Войти",
      signInWithEmail: "Войти по электронной почте",
      signInWithUsername: "Войти по имени пользователя",
      signUp: "Зарегистрироваться",
      signOut: "Выйти",
      changePassword: "Изменить пароль",
      resetPassword: "Сбросить пароль",
      updateProfile: "Обновить профиль",
      createApiKey: "Создать ключ API",
      revokeApiKey: "Отозвать ключ API"
    }
  }
};
var ru_RU_default = ruRU;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/locales/ru-RU.js
var ruRU2 = {
  ...ru_RU_default,
  errors: {
    generic: "Что-то пошло не так. Повторите попытку.",
    network: "Не удалось связаться с сервером. Проверьте подключение и повторите попытку.",
    rateLimited: "Слишком много попыток. Подождите немного и повторите.",
    INVALID_EMAIL_OR_PASSWORD: "Неверный адрес эл. почты или пароль.",
    INVALID_USERNAME_OR_PASSWORD: "Неверное имя пользователя или пароль.",
    INVALID_PASSWORD: "Неверный пароль.",
    INVALID_EMAIL: "Введите корректный адрес эл. почты.",
    INVALID_USERNAME: "Имя пользователя может содержать только буквы, цифры, подчёркивания и точки.",
    USERNAME_TOO_SHORT: "Имя пользователя слишком короткое.",
    USERNAME_TOO_LONG: "Имя пользователя слишком длинное.",
    USERNAME_IS_ALREADY_TAKEN: "Это имя пользователя уже занято.",
    USER_ALREADY_EXISTS: "Аккаунт с этим адресом эл. почты уже существует.",
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Аккаунт с этим адресом эл. почты уже существует. Укажите другой адрес.",
    PASSWORD_TOO_SHORT: "Пароль слишком короткий.",
    RESET_PASSWORD_DISABLED: "Самостоятельный сброс пароля не включён. Обратитесь к администратору, чтобы сбросить пароль.",
    PASSWORD_TOO_LONG: "Пароль слишком длинный.",
    EMAIL_NOT_VERIFIED: "Подтвердите адрес эл. почты перед входом.",
    INVALID_TOKEN: "Ссылка недействительна или устарела.",
    TOKEN_EXPIRED: "Срок действия ссылки истёк.",
    ACCOUNT_DISABLED: "Этот аккаунт отключён. Обратитесь к администратору.",
    SERVICE_ACCOUNT_NO_LOGIN: "Сервисный аккаунт не может входить в систему: он работает только через API-ключи.",
    invalidOriginWithAddress: "Этот источник не является доверенным. Укажите app.publicOrigin в config.yml как {{origin}}, перезапустите приложение и повторите попытку.",
    INVALID_ORIGIN: "Этот источник не является доверенным. Проверьте app.publicOrigin в config.yml, перезапустите приложение и повторите попытку.",
    FAILED_TO_UNLINK_LAST_ACCOUNT: en_US_default.errors.FAILED_TO_UNLINK_LAST_ACCOUNT,
    INVALID_CSRF_ORIGIN: "Запрос пришёл с другого сайта и был отклонён. Перезагрузите страницу и повторите попытку."
  },
  // The settings pages are not translated into this language yet; English is shown.
  settings: withPluralForms(en_US_default.settings, "ru-RU"),
  guide: en_US_default.guide,
  prompt: en_US_default.prompt,
  sso: en_US_default.sso,
  account: withPluralForms(en_US_default.account, "ru-RU")
};
var ru_RU_default2 = ruRU2;
export {
  ru_RU_default2 as default
};
//# sourceMappingURL=ru-RU-C54S2CLS.js.map
