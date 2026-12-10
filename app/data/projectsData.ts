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
  blobPalette: [string, string, string]; // three.js blob colors (ticket 12)
  accent: string; // small accent on the card
}

export interface Project {
  id: number;
  name: string;
  description: string;
  tags: string[];
  image: string;
  caseStudy?: CaseStudy;
  showcase?: Showcase;
  github?: string;
  url?: string;
  slug: string;
}

export const myProjects: Project[] = [
  {
    id: 1,
    name: "Jackpot Play",
    description:
      "Company website built in a team with backend developers: responsive layouts, contact form API integration, SEO and accessibility.",
    tags: [SKILLS.next, SKILLS.typescript, SKILLS.tailwind],
    image: "/projects/project_jackpot.webp",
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
    url: "https://jackpotplay.fun/",
    showcase: {
      kind: "team",
      cardColors: ["#5B49C9", "#2E2180"],
      blobPalette: ["#FFE7C4", "#FFB674", "#8A2E5C"],
      accent: "#FF6B4A",
    },
    slug: "jpp",
  },
  {
    id: 2,
    name: "Storyteller",
    description:
      "AI app that writes short stories for young children, tailored by age, in English and Italian, with login and saved stories.",
    tags: [
      SKILLS.figma,
      SKILLS.next,
      SKILLS.typescript,
      SKILLS.gemini,
      SKILLS.supabase,
    ],
    image: "/projects/project_storyteller.webp",
    github: "https://github.com/giadantioco/ai-story-teller",
    url: "https://storyteller-by-jade.vercel.app/",
    showcase: {
      kind: "solo",
      cardColors: ["#9A3F8E", "#3E1A66"],
      blobPalette: ["#F3E6FF", "#FF7495", "#5A2EA6"],
      accent: "#FF7495",
    },
    slug: "ai-storyteller",
  },
  {
    id: 3,
    name: "Weather App",
    description:
      "Weather forecast app with location search, rebuilt from vanilla JavaScript to Next.js using Open-Meteo data.",
    tags: [SKILLS.figma, SKILLS.next, SKILLS.typescript, SKILLS.sass],
    image: "/projects/project_weatherapp.webp",
    github: "https://github.com/giadantioco/weather-app",
    url: "https://weather-by-jade.vercel.app/",
    showcase: {
      kind: "refactor",
      cardColors: ["#3F6BD0", "#1E2A72"],
      blobPalette: ["#DDF3FF", "#7FB8FF", "#3B2A8C"],
      accent: "#7FB8FF",
    },
    slug: "weather-app",
  },
  // {
  //   id: 4,
  //   name: "CRM",
  //   description:
  //     "Product management dashboard with login and full CRUD: browse, create, edit and delete products via the Platzi Fake Store API.",
  //   tags: [SKILLS.figma, SKILLS.next, SKILLS.typescript, SKILLS.tailwind],
  //   image: "/projects/project_crm.png",
  //   github: "https://github.com/giadantioco/cybernext",
  //   slug: "crm",
  // },
  // {
  //   id: 5,
  //   name: "Pricing App",
  //   description: "Lorem ipsum ...",
  //   tags: [SKILLS.figma, SKILLS.html, SKILLS.css, SKILLS.javascript],
  //   image: "/projects/project_pricingapp.webp",
  //   github: "#",
  //   url: "",
  //   slug: "pricing-app",
  // },
  // {
  //   id: 6,
  //   name: "Pricing App",
  //   tags: ["HTML", "CSS", "JS"],
  //   image: "/projects/project_weatherapp.webp",
  //   github: "#",
  //   url: "",
  //   slug:
  // },
];
