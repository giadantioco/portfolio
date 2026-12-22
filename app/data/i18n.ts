import type { CaseStudy, Showcase } from "./projectsData";

export const LANGS = ["en", "it"] as const;
export const DEFAULT_LANG: Lang = "it";

export function localePath(lang: Lang, path: string): string {
  if (lang === DEFAULT_LANG) return path;
  return `/${lang}${path}`;
}

export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

const EN = {
  metaDescription:
    "Giada Antioco, creative frontend developer near Milan. React, Next.js and TypeScript interfaces, with a graphic design background.",
  nWork: "Work",
  nAbout: "About",
  nContact: "Contact",
  status: "Available now",
  statusNow: " now",
  menu: "Open menu",
  closeMenu: "Close menu",
  navMain: "Main",
  language: "Language",
  // Hero
  intro: "Intro",
  tagline: "From a Figma frame to something you can touch.",
  loc: "Based near Milan — hybrid or remote",
  langs: "Native Italian · English C1",
  // About
  statement: {
    start: "I came to code by choice. ",
    accent: "I studied graphic design, ",
    end: "— and I still notice when the spacing is off by two pixels.",
  },

  abody:
    "Before code, I spent ten years in London, the last two coordinating events, then worked in an office back in Italy. That taught me to plan, keep deadlines and talk to clients. In a team I use the same skills: I read the Figma file, ask the right questions and ship components that stay true to the design on every screen.",
  cv: "Download CV",
  cvUrl: "/documents/CV-Giada-Antioco-en.pdf",
  // Stack + heatmap. Headings are split so the accent <span> stays in the component.
  stackTitle: { accent: "Stack", end: " & activity" },
  build: "Build",
  also: "Also",
  a11y: "Accessibility",
  githubActivity: "GitHub activity",
  less: "Less",
  more: "More",
  asof: (date: string) => `Data as of ${date}`,
  count: (total: number) => `${total} contributions · last 4 months`,
  tip: (count: number, date: string) =>
    `${count} contribution${count === 1 ? "" : "s"} · ${date}`,
  // Work
  workTitle: { start: "Selected", accent: "work" },
  workCount: (total: string) => `${total} projects`,
  projects: "Projects",
  projectOf: "of",
  previousProject: "Previous project",
  nextProject: "Next project",
  projectKinds: {
    team: "Freelance · Team project",
    solo: "Personal project",
    refactor: "Refactor",
  } satisfies Record<Showcase["kind"], string>,
  live: "Live website",
  code: "See on GitHub",
  caseStudyLabels: {
    problem: "Problem",
    role: "My role",
    challenge: "Challenge",
    solution: "Solution",
    learned: "What I learned",
  } satisfies Record<keyof CaseStudy, string>,
  readCaseStudy: "Read the case study",
  backToProjects: "Back to projects",
  toWrite: "[to write]",
  // Contact + footer
  contactTitle: { start: "Let’s", accent: " build", end: " something" },
  msg: "Message",
  email: "Email",
  send: "Send message",
  sending: "Sending…",
  sent: "Thanks! Your message is on its way.",
  sendError: "Something went wrong. Try again, or write to me directly.",
  orwrite: "Or write to me at",
  foot: "Built with Next.js and Tailwind CSS",
};

// Every language must have exactly the EN keys (and the same function signatures):
// a missing or extra key is a TypeScript error.
export type Dictionary = typeof EN;

const IT: Dictionary = {
  metaDescription:
    "Giada Antioco, creative frontend developer vicino a Milano. Interfacce in React, Next.js e TypeScript, con una formazione in grafica.",
  nWork: "Lavori",
  nAbout: "Chi sono",
  nContact: "Contatti",
  status: "Disponibile ora",
  statusNow: " ora",
  menu: "Apri menu",
  closeMenu: "Chiudi menu",
  navMain: "Principale",
  language: "Lingua",
  intro: "Introduzione",
  tagline: "Da un frame di Figma a qualcosa che puoi toccare.",
  loc: "Vicino a Milano — ibrido o da remoto",
  langs: "Italiano madrelingua · Inglese C1",
  statement: {
    start: "Sono arrivata al codice per scelta. ",
    accent: "Ho studiato grafica, ",
    end: "— e mi accorgo ancora quando una spaziatura è sbagliata di due pixel.",
  },
  abody:
    "Prima del codice ho passato dieci anni a Londra, gli ultimi due a coordinare eventi, e poi ho lavorato in un ufficio in Italia. Ho imparato a pianificare, rispettare le scadenze e parlare con i clienti. In team uso le stesse capacità: leggo il file Figma, faccio le domande giuste e consegno componenti fedeli al design su ogni schermo.",
  cv: "Scarica il CV",
  cvUrl: "/documents/CV-Giada-Antioco-it.pdf",
  stackTitle: { accent: "Stack", end: " & attività" },
  build: "Sviluppo",
  also: "Anche",
  a11y: "Accessibilità",
  githubActivity: "Attività su GitHub",
  less: "Meno",
  more: "Più",
  asof: (date) => `Dati al ${date}`,
  count: (total) => `${total} contributi · ultimi 4 mesi`,
  tip: (count, date) =>
    `${count} contribut${count === 1 ? "o" : "i"} · ${date}`,
  workTitle: { start: "Progetti", accent: "scelti" },
  workCount: (total) => `${total} progetti`,
  projects: "Progetti",
  projectOf: "di",
  previousProject: "Progetto precedente",
  nextProject: "Progetto successivo",
  projectKinds: {
    team: "Freelance · Progetto in team",
    solo: "Progetto personale",
    refactor: "Refactor",
  },
  live: "Vai al sito",
  code: "Vedi su GitHub",
  caseStudyLabels: {
    problem: "Problema",
    role: "Il mio ruolo",
    challenge: "Sfida",
    solution: "Soluzione",
    learned: "Cosa ho imparato",
  },
  readCaseStudy: "Leggi la case study",
  backToProjects: "Torna ai progetti",
  toWrite: "[da scrivere]",
  contactTitle: { start: "", accent: "Costruiamo", end: " qualcosa" },
  msg: "Messaggio",
  email: "Email",
  send: "Invia messaggio",
  sending: "Invio in corso…",
  sent: "Grazie! Il tuo messaggio è stato inviato.",
  sendError: "Qualcosa è andato storto. Riprova, oppure scrivimi direttamente.",
  orwrite: "Oppure scrivimi a",
  foot: "Realizzato con Next.js e Tailwind CSS",
};

export const DICTIONARY: Record<Lang, Dictionary> = { en: EN, it: IT };
