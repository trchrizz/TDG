// Typed i18next resources. Canonical locale = en (the fallbackLng), NOT de:
// en.ts preserves literal types via `as const`, so tsc rejects typos like
// t("hud.wavve") AND missing/misnamed {{placeholders}}. (Plain JSON imports
// would widen every value to string and lose placeholder checking.)
import "i18next";
import type en from "./locales/en.ts";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    returnNull: false;
    resources: {
      translation: typeof en;
    };
  }
}