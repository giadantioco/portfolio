export const LANGS = ["en", "it"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

const EN = {
  nWork: "Work",
  nAbout: "About",
  nContact: "Contact",
  status: "Available",
  statusNow: " now",
  menu: "Open menu",
  closeMenu: "Close menu",
  navMain: "Main",
  language: "Language",
};

// Every language must have exactly the EN keys: a missing or extra key is a TypeScript error.
export type Dictionary = Record<keyof typeof EN, string>;

const IT: Dictionary = {
  nWork: "Lavori",
  nAbout: "Chi sono",
  nContact: "Contatti",
  status: "Disponibile",
  statusNow: " ora",
  menu: "Apri menu",
  closeMenu: "Chiudi menu",
  navMain: "Principale",
  language: "Lingua",
};

export const DICTIONARY: Record<Lang, Dictionary> = { en: EN, it: IT };
