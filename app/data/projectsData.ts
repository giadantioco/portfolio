import type { Lang } from "./i18n";
import { SKILLS } from "./skillsData";

export interface CaseStudy {
  problem: string;
  role: string;
  challenge: string;
  solution: string;
  learned: string;
}

export interface Showcase {
  kind: "team" | "solo" | "refactor";
  cardColors: [string, string]; // card gradient
}

interface ProjectBase {
  id: number;
  name: string;
  tags: string[];
  image: string;
  caseStudyImg?: string;
  showcase?: Showcase;
  github?: string;
  url?: string;
  slug: string;
}

// English texts + required Italian ones (`it`). A case study exists in both languages or in neither.
// /case-studies/[slug] reads it.caseStudy, and /en/case-studies/[slug] reads the top-level caseStudy.
type ProjectTexts =
  | {
      description: string;
      caseStudy?: never;
      it: { description: string; caseStudy?: never };
    }
  | {
      description: string;
      caseStudy: CaseStudy;
      it: { description: string; caseStudy: CaseStudy };
    };

export type Project = ProjectBase & ProjectTexts;

// Texts in the active language: "it" reads only the `it` block, no English fallback.
export function getProjectText(
  project: Project,
  lang: Lang,
): { description: string; caseStudy?: CaseStudy } {
  if (lang === "it") return project.it;
  return { description: project.description, caseStudy: project.caseStudy };
}

export const myProjects: Project[] = [
  {
    id: 1,
    name: "Jackpot Play",
    description:
      "Website for JackPot Play, a B2B iGaming platform, built with a remote backend team. I built the pages, the reusable components and the contact form connected to the team’s API.",
    tags: [SKILLS.next, SKILLS.typescript, SKILLS.tailwind],
    image: "/projects/project_jackpot.webp",
    caseStudyImg: "/images/slug_jpp.webp",
    caseStudy: {
      problem:
        "JackPot Play needed a marketing website to present its app, explain how it works and let businesses get in touch with the team.",
      role: "I built the frontend with Next.js and Tailwind CSS, working alongside a backend team through a Bitbucket pull-request workflow. I developed the pages, the reusable components and the contact form connected to the team's API.",
      challenge:
        "The contact form had to send data to a separate backend API, and the browser blocked the requests as mixed content: a secure HTTPS page was calling an endpoint over plain HTTP.",
      solution:
        "I added client-side validation, matched the request to the API documentation shared by the backend developers and moved the calls to HTTPS. I also kept interactive parts (form, FAQ accordion, team carousel) in small client components, so the rest of the site stays static.",
      learned:
        "How to collaborate with backend developers through API docs and code reviews, and how much small details matter: accessibility work and SEO setup brought the site to 100 on Lighthouse SEO.",
    },
    it: {
      description:
        "Sito di JackPot Play, piattaforma B2B per l’iGaming, sviluppato con un team backend da remoto. Ho realizzato le pagine, i componenti riutilizzabili e il form contatti collegato all’API del team.",
      caseStudy: {
        problem:
          "JackPot Play aveva bisogno di un sito di marketing per presentare la sua app, spiegare come funziona e permettere alle aziende di contattare il team.",
        role: "Ho sviluppato il frontend con Next.js e Tailwind CSS, lavorando con un team backend tramite un flusso di pull request su Bitbucket. Ho realizzato le pagine, i componenti riutilizzabili e il form contatti collegato all’API del team.",
        challenge:
          "Il form contatti doveva inviare dati a un’API backend separata, e il browser bloccava le richieste come contenuto misto: una pagina sicura in HTTPS chiamava un endpoint in HTTP semplice.",
        solution:
          "Ho aggiunto la validazione lato client, allineato la richiesta alla documentazione API condivisa dagli sviluppatori backend e spostato le chiamate su HTTPS. Ho anche tenuto le parti interattive (form, FAQ ad accordion, carosello del team) in piccoli client component, così il resto del sito resta statico.",
        learned:
          "Come collaborare con sviluppatori backend tramite documentazione API e code review, e quanto contano i piccoli dettagli: il lavoro su accessibilità e SEO ha portato il sito a 100 su Lighthouse SEO.",
      },
    },
    url: "https://jackpotplay.fun/",
    showcase: {
      kind: "team",
      cardColors: ["#5B49C9", "#2E2180"],
    },
    slug: "jpp",
  },
  {
    id: 2,
    name: "Storyteller",
    description:
      "AI app that writes short stories for young children, tailored by age, in English and Italian, with login and a personal library of saved stories. Designed in Figma, built from scratch.",
    tags: [
      SKILLS.figma,
      SKILLS.next,
      SKILLS.typescript,
      SKILLS.gemini,
      SKILLS.supabase,
    ],
    image: "/projects/project_storyteller.webp",
    caseStudyImg: "/images/slug_storyteller.webp",
    caseStudy: {
      problem:
        "A story that works for a two-year-old doesn't work for a five-year-old. I wanted an app that writes stories suited to the child's age, in the family's language, and lets parents keep the ones they like.",
      role: "This is a solo project: I designed the interface in Figma and developed the app with Next.js and TypeScript, from story generation with Gemini to login and the saved stories library.",
      challenge:
        "The first version was in English only and stories couldn't be saved. I had to add a second language, user accounts and a database to an existing app, with very little experience on the backend side.",
      solution:
        "I added English and Italian with next-intl and introduced age bands to adapt the stories. For accounts and data I chose Supabase: users sign in with a magic link, with no password to remember, and find their stories in a personal library.",
      learned:
        "How authentication and a database connect to a frontend, and how to extend an existing app one feature at a time. I also learned that languages are easier to plan from the start than to add later.",
    },
    it: {
      description:
        "Un’app AI che scrive brevi storie per bambini, adatte all’età, in italiano e inglese, con login e una libreria personale di storie salvate. Progettata in Figma, sviluppata da zero.",
      caseStudy: {
        problem:
          "Una storia adatta a un bambino di due anni non funziona per uno di cinque. Volevo un’app che scrivesse storie su misura per l’età, nella lingua della famiglia, e che permettesse ai genitori di conservare le preferite.",
        role: "È un progetto individuale: ho progettato l’interfaccia in Figma e sviluppato l’app con Next.js e TypeScript, dalla generazione delle storie con Gemini al login e alla libreria delle storie salvate.",
        challenge:
          "La prima versione era solo in inglese e le storie non si potevano salvare. Dovevo aggiungere una seconda lingua, gli account utente e un database a un’app già esistente, con pochissima esperienza lato backend.",
        solution:
          "Ho aggiunto italiano e inglese con next-intl e introdotto le fasce d’età per adattare le storie. Per account e dati ho scelto Supabase: si accede con un magic link, senza password da ricordare, e si ritrovano le proprie storie in una libreria personale.",
        learned:
          "Come autenticazione e database si collegano a un frontend, e come far crescere un’app esistente una funzionalità alla volta. Ho anche imparato che le lingue è più facile prevederle dall’inizio che aggiungerle dopo.",
      },
    },
    github: "https://github.com/giadantioco/ai-story-teller",
    url: "https://storyteller-by-jade.vercel.app/",
    showcase: {
      kind: "solo",
      cardColors: ["#9A3F8E", "#3E1A66"],
    },
    slug: "ai-storyteller",
  },
  {
    id: 3,
    name: "HMP",
    description:
      "Live e-commerce for custom-cut metal and plastic. I built the frontend in WordPress with Oxygen from a Figma design, working with a designer and another developer.",
    tags: [SKILLS.figma, SKILLS.wordpress, SKILLS.oxygen, SKILLS.woocommerce],
    image: "/projects/project_hmp.webp",
    caseStudyImg: "/images/slug_hmp.webp",
    caseStudy: {
      problem:
        "HMP sells metal and plastic to both companies and hobbyists. The catalogue covers nine material families and twelve shapes, plus custom services like laser cutting and welding, so the site had to make it easy to find the right piece.",
      role: "I was responsible for the frontend in a three-person team. The designer created the design in Figma, I read it in Dev Mode and turned it into pages in WordPress with Oxygen, and the other developer handled the shop setup.",
      challenge:
        "I come from React and Next.js, so WordPress and Oxygen were new to me. I had to learn a different way of building pages while working on a real project for a real client.",
      solution:
        "The home page offers two clear paths: Shop for ready-made products and Custom for made-to-measure services. From there, visitors can start from the material or from the shape they need.",
      learned:
        "How to work inside a visual builder and a CMS, and how to share a project with a designer and another developer, each with a clear area of responsibility.",
    },
    it: {
      description:
        "E-commerce online di metalli e plastiche su misura. Ho sviluppato il frontend in WordPress con Oxygen a partire dal design in Figma, insieme a un designer e un altro sviluppatore.",
      caseStudy: {
        problem:
          "HMP vende metalli e plastiche sia ad aziende sia a hobbisti. Il catalogo comprende nove famiglie di materiali e dodici forme, più lavorazioni su misura come taglio laser e saldatura: il sito doveva rendere facile trovare il pezzo giusto.",
        role: "In un team di tre persone mi sono occupata del frontend. Il designer ha creato il design in Figma, io l'ho letto in Dev Mode e l'ho trasformato in pagine WordPress con Oxygen, e l'altro sviluppatore ha seguito la configurazione dello shop.",
        challenge:
          "Vengo da React e Next.js, quindi WordPress e Oxygen per me erano nuovi. Ho dovuto imparare un modo diverso di costruire le pagine lavorando su un progetto vero, per un cliente vero.",
        solution:
          "La home propone due percorsi chiari: Shop per i prodotti a catalogo e Custom per le lavorazioni su misura. Da lì si può partire dal materiale o dalla forma che serve.",
        learned:
          "Come si lavora con un builder visuale e un CMS, e come si divide un progetto con un altro sviluppatore, ognuno con la propria area di responsabilità.",
      },
    },
    url: "https://hobbymetalplast.it/",
    showcase: {
      kind: "team",
      cardColors: ["#264194", "#0C2367"],
    },
    slug: "hmp",
  },
];
