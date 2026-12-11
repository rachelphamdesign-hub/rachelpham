export type WorkCategorySlug =
  | "ui-ux-design"
  | "event-design"
  | "brand-identity"
  | "editorial-design";

export type WorkCategory = {
  slug: WorkCategorySlug;
  label: string;
  description: string;
  projectSlugs: string[];
  /** Subtle glass tint for the frosted face (keeps folders distinct without loud color). */
  folder: {
    back: string;
    tab: string;
    glass: string;
    glassBorder: string;
    sheen: string;
    shadow: string;
  };
};

export const workCategories: WorkCategory[] = [
  {
    slug: "ui-ux-design",
    label: "UI/UX Design",
    description: "Product interfaces, UX flows, and digital experiences.",
    projectSlugs: ["social-robots", "cashpay", "trackguard", "applied-research-101"],
    folder: {
      back: "#2a2e34",
      tab: "#23272c",
      glass: "rgba(248, 250, 252, 0.42)",
      glassBorder: "rgba(255, 255, 255, 0.58)",
      sheen: "rgba(255, 255, 255, 0.72)",
      shadow: "rgba(28, 32, 40, 0.16)",
    },
  },
  {
    slug: "event-design",
    label: "Event Design",
    description: "Conference branding, signage, and event storytelling.",
    projectSlugs: ["research-infosource-rankings", "ideas-to-impact", "fhir-north"],
    folder: {
      back: "#312c2b",
      tab: "#292524",
      glass: "rgba(252, 248, 246, 0.4)",
      glassBorder: "rgba(255, 250, 247, 0.55)",
      sheen: "rgba(255, 252, 250, 0.7)",
      shadow: "rgba(40, 30, 28, 0.16)",
    },
  },
  {
    slug: "brand-identity",
    label: "Brand Identity",
    description: "Visual systems, packaging, and brand language.",
    projectSlugs: ["waterloo-biofilter", "vot-coffee", "sweet-sunset"],
    folder: {
      back: "#282f2e",
      tab: "#222827",
      glass: "rgba(246, 252, 250, 0.4)",
      glassBorder: "rgba(248, 255, 252, 0.55)",
      sheen: "rgba(250, 255, 253, 0.7)",
      shadow: "rgba(28, 40, 38, 0.16)",
    },
  },
  {
    slug: "editorial-design",
    label: "Editorial Design",
    description: "Layout, storytelling, and editorial visuals for print and digital.",
    projectSlugs: ["chh-annual-report", "icon-film-magazine", "classic-anime-magazine"],
    folder: {
      back: "#2e302a",
      tab: "#272924",
      glass: "rgba(250, 250, 246, 0.4)",
      glassBorder: "rgba(255, 255, 250, 0.52)",
      sheen: "rgba(255, 255, 252, 0.68)",
      shadow: "rgba(36, 38, 30, 0.16)",
    },
  },
];

export function getWorkCategory(slug: string): WorkCategory | undefined {
  return workCategories.find((category) => category.slug === slug);
}

export function isWorkCategorySlug(slug: string): slug is WorkCategorySlug {
  return workCategories.some((category) => category.slug === slug);
}
