import { defineRouting } from "next-intl/routing";

// فعلاً فقط فارسی. برای انگلیسی: "en" را به locales اضافه کن و messages/en.json بساز.
export const routing = defineRouting({
  locales: ["fa"],
  defaultLocale: "fa",
  localePrefix: "as-needed",
});
