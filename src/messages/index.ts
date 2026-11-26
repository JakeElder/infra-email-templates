import { ar } from "./ar.js";
import { bn } from "./bn.js";
import { da } from "./da.js";
import { de } from "./de.js";
import { en } from "./en.js";
import { es } from "./es.js";
import { fi } from "./fi.js";
import { fr } from "./fr.js";
import { hi } from "./hi.js";
import { id } from "./id.js";
import { it } from "./it.js";
import { ja } from "./ja.js";
import { ko } from "./ko.js";
import { ms } from "./ms.js";
import { nl } from "./nl.js";
import { no } from "./no.js";
import { pl } from "./pl.js";
import { pt } from "./pt.js";
import { ru } from "./ru.js";
import { sv } from "./sv.js";
import { th } from "./th.js";
import { tr } from "./tr.js";
import { vi } from "./vi.js";
import { zh } from "./zh.js";
import type { Messages } from "./types.js";

export { getChaisotMessages } from "./chaisot.js";

// Mirrors the 2pm-web locale set (src/lib/i18n/messages.ts); the supported
// languages live there, regional variants resolve to these base tags.
export const locales = [
  "en",
  "th",
  "fr",
  "ja",
  "ar",
  "de",
  "es",
  "it",
  "pt",
  "nl",
  "ko",
  "zh",
  "vi",
  "id",
  "ms",
  "hi",
  "bn",
  "ru",
  "tr",
  "pl",
  "sv",
  "da",
  "no",
  "fi",
] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const messages = {
  en,
  th,
  fr,
  ja,
  ar,
  de,
  es,
  it,
  pt,
  nl,
  ko,
  zh,
  vi,
  id,
  ms,
  hi,
  bn,
  ru,
  tr,
  pl,
  sv,
  da,
  no,
  fi,
} satisfies Record<Locale, Messages>;

// Chaisot fallback order: exact tag, base language, English.
export const getMessages = (locale: string): Messages => {
  const catalog = messages as Record<string, Messages>;
  return catalog[locale] ?? catalog[locale.split("-")[0]] ?? en;
};
