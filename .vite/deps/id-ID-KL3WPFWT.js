import {
  withPluralForms
} from "./chunk-HHBESA3G.js";
import {
  en_US_default
} from "./chunk-F6L64VRL.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/locales/id-ID.js
var idID = {
  audit: {
    operations: {
      signIn: "Masuk",
      signInWithEmail: "Masuk dengan email",
      signInWithUsername: "Masuk dengan nama pengguna",
      signUp: "Daftar",
      signOut: "Keluar",
      changePassword: "Ubah kata sandi",
      resetPassword: "Atur ulang kata sandi",
      updateProfile: "Perbarui profil",
      createApiKey: "Buat kunci API",
      revokeApiKey: "Cabut kunci API"
    }
  }
};
var id_ID_default = idID;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/locales/id-ID.js
var idID2 = {
  ...id_ID_default,
  errors: {
    generic: "Ada yang tidak beres. Silakan coba lagi.",
    network: "Tidak dapat menjangkau server. Periksa koneksi Anda dan coba lagi.",
    rateLimited: "Terlalu banyak percobaan. Harap tunggu sebentar dan coba lagi.",
    INVALID_EMAIL_OR_PASSWORD: "Email atau kata sandi salah.",
    INVALID_USERNAME_OR_PASSWORD: "Nama pengguna atau kata sandi salah.",
    INVALID_PASSWORD: "Kata sandi salah.",
    INVALID_EMAIL: "Masukkan alamat email yang valid.",
    INVALID_USERNAME: "Nama pengguna hanya boleh berisi huruf, angka, garis bawah, dan titik.",
    USERNAME_TOO_SHORT: "Nama pengguna ini terlalu pendek.",
    USERNAME_TOO_LONG: "Nama pengguna ini terlalu panjang.",
    USERNAME_IS_ALREADY_TAKEN: "Nama pengguna ini sudah dipakai.",
    USER_ALREADY_EXISTS: "Akun dengan email ini sudah ada.",
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Akun dengan email ini sudah ada. Gunakan email lain.",
    PASSWORD_TOO_SHORT: "Kata sandi ini terlalu pendek.",
    RESET_PASSWORD_DISABLED: "Reset kata sandi layanan mandiri tidak diaktifkan. Hubungi administrator untuk mengatur ulang kata sandi Anda.",
    PASSWORD_TOO_LONG: "Kata sandi ini terlalu panjang.",
    EMAIL_NOT_VERIFIED: "Verifikasi alamat email Anda sebelum masuk.",
    INVALID_TOKEN: "Tautan ini tidak valid atau telah kedaluwarsa.",
    TOKEN_EXPIRED: "Tautan ini telah kedaluwarsa.",
    ACCOUNT_DISABLED: "Akun ini dinonaktifkan. Hubungi administrator Anda.",
    SERVICE_ACCOUNT_NO_LOGIN: "Akun layanan tidak dapat masuk; itu hanya bekerja melalui kunci API.",
    invalidOriginWithAddress: "Asal ini tidak dipercaya. Atur app.publicOrigin di config.yml ke {{origin}}, mulai ulang aplikasi, dan coba lagi.",
    INVALID_ORIGIN: "Asal ini tidak dipercaya. Centang app.publicOrigin di config.yml, mulai ulang aplikasi, dan coba lagi.",
    FAILED_TO_UNLINK_LAST_ACCOUNT: en_US_default.errors.FAILED_TO_UNLINK_LAST_ACCOUNT,
    INVALID_CSRF_ORIGIN: "Permintaan ini datang dari situs lain dan ditolak. Muat ulang halaman dan coba lagi."
  },
  // The settings pages are not translated into this language yet; English is shown.
  settings: withPluralForms(en_US_default.settings, "id-ID"),
  guide: en_US_default.guide,
  prompt: en_US_default.prompt,
  sso: en_US_default.sso,
  account: withPluralForms(en_US_default.account, "id-ID")
};
var id_ID_default2 = idID2;
export {
  id_ID_default2 as default
};
//# sourceMappingURL=id-ID-KL3WPFWT.js.map
