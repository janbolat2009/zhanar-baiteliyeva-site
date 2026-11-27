// Central site configuration. Everything here is either taken from the 2026 CV,
// the official Nazarbayev University research profile, or is a neutral UI string.

export const site = {
  name: "Zhanar Baiteliyeva",
  jobTitle: "Assistant Professor",
  department: "Department of Kazakh Language and Turkic Studies",
  school: "School of Sciences and Humanities",
  university: "Nazarbayev University",
  place: "Astana, Kazakhstan",
  email: "zhbaiteliyeva@nu.edu.kz",

  // Set SITE_URL in the build environment (or edit this line) once the final domain is known.
  url: (process.env.SITE_URL || "https://zhanar-baiteliyeva.vercel.app").replace(/\/$/, ""),

  // Replace with the real scheduling link (Calendly, Outlook Bookings, NU booking page, ...).
  // While it still holds the placeholder, the "Book a meeting" button falls back to an
  // e-mail request so that no visitor lands on a dead link.
  bookingUrl: "https://calendar.app.google/ppxWh9iXwwDdFSQy8",

  lastReviewed: "27 November 2026",
  description:
    "Zhanar Baiteliyeva, Assistant Professor at Nazarbayev University (Astana). Kazakh and Turkic linguistics: the spoken Kazakh of multilingual youth, language contact, ethnolinguistics and the teaching of Kazakh. Publications, books, talks and contact.",
};

export const profiles = {
  nu: {
    label: "Nazarbayev University research profile",
    short: "NU Research Portal",
    url: "https://research.nu.edu.kz/ru/persons/zhanar-baiteliyeva/",
  },
  orcid: {
    label: "ORCID 0000-0002-8906-5876",
    short: "ORCID",
    url: "https://orcid.org/0000-0002-8906-5876",
  },
  scopus: {
    label: "Scopus author profile",
    short: "Scopus",
    url: "https://www.scopus.com/authid/detail.uri?authorId=60086764300",
  },
  researchgate: {
    label: "ResearchGate profile",
    short: "ResearchGate",
    url: "https://www.researchgate.net/profile/Zhanar-Baiteliyeva",
  },
  academia: {
    label: "Academia.edu profile",
    short: "Academia.edu",
    url: "https://independent.academia.edu/ZhanarBaiteliyeva",
  },
};

export const nav = [
  { href: "/about/", label: "About", title: "About" },
  { href: "/research/", label: "Research", title: "Research" },
  { href: "/publications/", label: "Publications", title: "Publications" },
  { href: "/books/", label: "Books", title: "Books & Teaching Materials" },
  { href: "/conferences/", label: "Conferences", title: "Conferences & Presentations" },
  { href: "/teaching/", label: "Teaching", title: "Teaching & Academic Service" },
  { href: "/awards/", label: "Awards", title: "Awards & Honors" },
  { href: "/media/", label: "Media", title: "News / Media" },
  { href: "/contact/", label: "Contact", title: "Contact / Book a Meeting" },
];

// Thematic tags used to filter publications. Assigned by title and abstract.
export const themes = {
  youth: {
    label: "Youth speech and public speaking",
    text: "How Kazakh university students speak: linguistic and non-linguistic causes of positive and negative processes in their speech, the Kazakh national speech culture, and ways to improve elocution.",
  },
  multi: {
    label: "Multilingualism and language contact",
    text: "Language contact in Kazakhstan, the speech of multilingual youth, and the status and prestige of Kazakh in a trilingual setting.",
  },
  ethno: {
    label: "Ethnolinguistics and phraseology",
    text: "Ethnocultural motivation of linguistic units: phraseology, etymology and proverbs. The horse in Kazakh language and culture is the subject of her candidate research and of many early papers.",
  },
  teach: {
    label: "Teaching and assessing Kazakh",
    text: "Methods and standards for teaching Kazakh as a second language, language testing and assessment, textbooks and online courses.",
  },
  mongolia: {
    label: "Kazakh in Mongolia",
    text: "Regional variation in the Kazakh of the Bayan-Ölgii region of Mongolia: lexical, phraseological and word-formation features, drawing on a 2022 field expedition.",
  },
  myth: {
    label: "Kazakh mythology",
    text: "Research directions in the study of Kazakh mythology and questions of teaching it, including work presented at conferences on the heritage of Serikbol Kondybay.",
  },
  comp: {
    label: "Kazakh–Turkish comparison and terminology",
    text: "Comparative notes on Kazakh and Turkish: noun suffixes, flexions and terminology.",
  },
  media: {
    label: "Language ecology in media",
    text: "Linguistic ecology of media and online information spaces, including the use of invective means in contemporary newspapers and magazines.",
  },
};

export const typeLabels = {
  article: "Journal article",
  proceedings: "Conference proceedings",
  book: "Monograph",
  textbook: "Textbook",
  encyclopedia: "Encyclopedic publication",
  course: "Online course",
};
