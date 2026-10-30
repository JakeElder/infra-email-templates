import { en } from "./en.js";
import { th } from "./th.js";
import type { Messages } from "./types.js";

export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const messages = { en, th } satisfies Record<Locale, Messages>;
