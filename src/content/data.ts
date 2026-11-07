export interface Inspiration {
  name: string;
  href: string;
  desc: { en: string; es: string };
  /** Optional: what I actually took from them, in my own words. */
  takeaway?: { en: string; es: string };
}

export const inspiration: Inspiration[] = [
  {
    name: "Ali Abdaal",
    href: "https://aliabdaal.com",
    desc: {
      en: "Ex-Doctor and YouTuber focused on productivity and enjoying the process of things.",
      es: "Ex-médico y youtuber centrado en la productividad y en disfrutar del proceso.",
    },
  },
  {
    name: "Tiago Forte",
    href: "https://fortelabs.com",
    desc: {
      en: "Creator of the PARA framework to organise our thoughts and ideas.",
      es: "Creador del método PARA para organizar nuestras ideas y pensamientos.",
    },
  },
  {
    name: "Chris Raroque",
    href: "https://www.youtube.com/@ChrisRaroque",
    desc: {
      en: "Indie app developer who builds and ships his own productivity apps in public.",
      es: "Desarrollador indie de apps que construye y lanza sus propias apps de productividad en público.",
    },
  },
  {
    name: "Marc Lou",
    href: "https://marclou.com",
    desc: {
      en: "Solo maker who ships small products fast and shares every step openly.",
      es: "Emprendedor en solitario que lanza productos pequeños rápido y comparte cada paso abiertamente.",
    },
  },
  {
    name: "Alex Hormozi",
    href: "https://www.acquisition.com",
    desc: {
      en: "Entrepreneur and author focused on building offers people can't refuse and scaling businesses.",
      es: "Emprendedor y autor centrado en crear ofertas irresistibles y en escalar negocios.",
    },
  },
];
