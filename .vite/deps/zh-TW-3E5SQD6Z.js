import {
  withPluralForms
} from "./chunk-HHBESA3G.js";
import {
  en_US_default
} from "./chunk-F6L64VRL.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/locales/zh-TW.js
var zhTW = {
  audit: {
    operations: {
      signIn: "登入",
      signInWithEmail: "使用電子郵件登入",
      signInWithUsername: "使用使用者名稱登入",
      signUp: "註冊",
      signOut: "登出",
      changePassword: "變更密碼",
      resetPassword: "重設密碼",
      updateProfile: "更新個人資料",
      createApiKey: "建立 API 金鑰",
      revokeApiKey: "撤銷 API 金鑰"
    }
  }
};
var zh_TW_default = zhTW;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/locales/zh-TW.js
var zhTW2 = {
  ...zh_TW_default,
  errors: {
    generic: "出了點問題。請再試一次。",
    network: "無法到達伺服器。檢查您的連線並重試。",
    rateLimited: "嘗試次數過多。請稍等片刻，然後重試。",
    INVALID_EMAIL_OR_PASSWORD: "電子郵件或密碼不正確。",
    INVALID_USERNAME_OR_PASSWORD: "使用者名稱或密碼不正確。",
    INVALID_PASSWORD: "密碼錯誤。",
    INVALID_EMAIL: "輸入有效的電子郵件地址。",
    INVALID_USERNAME: "使用者名稱只能包含字母、數字、下劃線和點。",
    USERNAME_TOO_SHORT: "該使用者名太短。",
    USERNAME_TOO_LONG: "該使用者名太長。",
    USERNAME_IS_ALREADY_TAKEN: "該使用者名已被佔用。",
    USER_ALREADY_EXISTS: "使用此電子郵件的帳戶已存在。",
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "使用此電子郵件的帳戶已存在。使用另一封電子郵件。",
    PASSWORD_TOO_SHORT: "該密碼太短。",
    RESET_PASSWORD_DISABLED: "自助密碼重設未啟用。請聯絡管理員重設您的密碼。",
    PASSWORD_TOO_LONG: "該密碼太長。",
    EMAIL_NOT_VERIFIED: "登入前驗證您的電子郵件地址。",
    INVALID_TOKEN: "此連結無效或已過期。",
    TOKEN_EXPIRED: "此連結已過期。",
    ACCOUNT_DISABLED: "該帳號已被停用。請聯絡您的管理員。",
    SERVICE_ACCOUNT_NO_LOGIN: "服務帳號無法登入；它只能通過 API 鍵起作用。",
    invalidOriginWithAddress: "此來源不受信任。將config.yml中的app.publicOrigin設定為{{origin}}，重新啟動應用程式，然後再試一次。",
    INVALID_ORIGIN: "此來源不受信任。檢查config.yml中的app.publicOrigin，重新啟動應用程式，然後再試一次。",
    FAILED_TO_UNLINK_LAST_ACCOUNT: en_US_default.errors.FAILED_TO_UNLINK_LAST_ACCOUNT,
    INVALID_CSRF_ORIGIN: "此請求來自另一個站點，但被拒絕。重新載入頁面並重試。"
  },
  // The settings pages are not translated into this language yet; English is shown.
  settings: withPluralForms(en_US_default.settings, "zh-TW"),
  guide: en_US_default.guide,
  prompt: en_US_default.prompt,
  sso: en_US_default.sso,
  account: withPluralForms(en_US_default.account, "zh-TW")
};
var zh_TW_default2 = zhTW2;
export {
  zh_TW_default2 as default
};
//# sourceMappingURL=zh-TW-3E5SQD6Z.js.map
