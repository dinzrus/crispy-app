import {
  withPluralForms
} from "./chunk-HHBESA3G.js";
import {
  en_US_default
} from "./chunk-F6L64VRL.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/locales/ja-JP.js
var jaJP = {
  audit: {
    operations: {
      signIn: "ログイン",
      signInWithEmail: "メールアドレスでサインイン",
      signInWithUsername: "ユーザー名でサインイン",
      signUp: "アカウント登録",
      signOut: "ログアウト",
      changePassword: "パスワードを変更",
      resetPassword: "パスワードをリセット",
      updateProfile: "プロフィールを更新",
      createApiKey: "API キーを作成",
      revokeApiKey: "API キーを失効"
    }
  }
};
var ja_JP_default = jaJP;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/locales/ja-JP.js
var jaJP2 = {
  ...ja_JP_default,
  errors: {
    generic: "問題が発生しました。もう一度試してください。",
    network: "サーバーに接続できませんでした。接続を確認して、もう一度試してください。",
    rateLimited: "試行回数が多すぎます。しばらく待ってから、もう一度試してください。",
    INVALID_EMAIL_OR_PASSWORD: "メールアドレスまたはパスワードが間違っています。",
    INVALID_USERNAME_OR_PASSWORD: "ユーザー名またはパスワードが正しくありません。",
    INVALID_PASSWORD: "パスワードが正しくありません。",
    INVALID_EMAIL: "有効なメールアドレスを入力してください。",
    INVALID_USERNAME: "ユーザー名には文字、数字、アンダースコア、ドットのみを含めることができます。",
    USERNAME_TOO_SHORT: "このユーザー名は短すぎます。",
    USERNAME_TOO_LONG: "このユーザー名は長すぎます。",
    USERNAME_IS_ALREADY_TAKEN: "このユーザー名はすでに使用されています。",
    USER_ALREADY_EXISTS: "このメールアドレスのアカウントはすでに存在します。",
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "このメールアドレスのアカウントはすでに存在します。別のメールアドレスを使用してください。",
    PASSWORD_TOO_SHORT: "このパスワードは短すぎます。",
    RESET_PASSWORD_DISABLED: "セルフサービスによるパスワードのリセットが有効になっていません。管理者に連絡してパスワードをリセットしてください。",
    PASSWORD_TOO_LONG: "このパスワードは長すぎます。",
    EMAIL_NOT_VERIFIED: "サインインする前にメールアドレスを確認してください。",
    INVALID_TOKEN: "このリンクは無効であるか、有効期限が切れています。",
    TOKEN_EXPIRED: "このリンクの有効期限は切れています。",
    ACCOUNT_DISABLED: "このアカウントは無効になっています。管理者に連絡してください。",
    SERVICE_ACCOUNT_NO_LOGIN: "サービス アカウントはサインインできません。 API キーを通じてのみ機能します。",
    invalidOriginWithAddress: "この発信元は信頼できません。 config.yml の app.publicOrigin を {{origin}} に設定し、アプリケーションを再起動して、再試行してください。",
    INVALID_ORIGIN: "この発信元は信頼できません。 config.yml の app.publicOrigin を確認し、アプリケーションを再起動して、再試行してください。",
    FAILED_TO_UNLINK_LAST_ACCOUNT: en_US_default.errors.FAILED_TO_UNLINK_LAST_ACCOUNT,
    INVALID_CSRF_ORIGIN: "このリクエストは別のサイトから来たもので拒否されました。ページをリロードして、もう一度お試しください。"
  },
  // The settings pages are not translated into this language yet; English is shown.
  settings: withPluralForms(en_US_default.settings, "ja-JP"),
  guide: en_US_default.guide,
  prompt: en_US_default.prompt,
  sso: en_US_default.sso,
  account: withPluralForms(en_US_default.account, "ja-JP")
};
var ja_JP_default2 = jaJP2;
export {
  ja_JP_default2 as default
};
//# sourceMappingURL=ja-JP-455LKMCR.js.map
