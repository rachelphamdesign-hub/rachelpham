import { workCategories } from "@/lib/workCategories";

export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  media: string;
  mediaType: "image" | "video";
  /** Still shown until hover, when `media` is a video. */
  cover?: string;
  /** When true with a video, always autoplay/loop instead of waiting for hover. */
  autoplayVideo?: boolean;
  /** Still for folder peeks when the card itself is video-only (no cover). */
  peek?: string;
  /** Show the whole frame instead of cropping it to the card. */
  fit?: "contain";
  /** Card color behind a contained cover. */
  coverBackground?: string;
  /** Extra white space above and below a contained cover. */
  coverInset?: boolean;
  /** Size of a contained cover, as a percentage of the card. */
  coverScale?: number;
};

export const workItems: WorkItem[] = [
  {
    slug: "social-robots",
    title: "Social Robots",
    category: "UX/UI · AI Product",
    year: "2025",
    description:
      "A UI/UX concept for an AI robot–based solution to loneliness, developed with the MEDIC team at Mohawk IDEAWORKS.",
    media: "/media/social-robots-hero.mp4",
    mediaType: "video",
    cover: "/media/social-robots-cover.jpg",
  },
  {
    slug: "cashpay",
    title: "CashPay",
    category: "UX/UI · Mobile App",
    year: "2023",
    description: "A finance app that makes managing money simple and effortless — designed from 0 to 1.",
    media: "/media/cashpay-key-feature-1.mp4",
    mediaType: "video",
    fit: "contain",
    coverBackground: "#ffffff",
    /** Still for grids / recommendations; work card autoplays the video. */
    cover: "/media/cashpay-hero-cover.jpg",
    autoplayVideo: true,
    /** Folder peek only — portrait phone mockup. */
    peek: "/media/image/cashpay.png",
  },
  {
    slug: "applied-research-101",
    title: "Applied Research 101",
    category: "UX/UI · Visual Design · Education",
    year: "2024",
    description: "Course visuals and templates that help students grasp applied research faster.",
    media: "/media/applied-research-101-hero-laptop.webp",
    mediaType: "image",
    fit: "contain",
    coverScale: 72,
  },
  {
    slug: "trackguard",
    title: "TrackGuard",
    category: "UX/UI · Mobile App",
    year: "2024",
    description: "Real-time protection for your vehicle, from research and personas to high-fidelity UI.",
    media: "/media/image/trackguard/home-cover.png",
    mediaType: "image",
    fit: "contain",
    coverBackground: "#ffffff",
    coverInset: true,
  },
  {
    slug: "research-infosource-rankings",
    title: "Research Infosource Rankings",
    category: "Event Design",
    year: "2025",
    description:
      "Celebration visuals for Mohawk IDEAWORKS ranking 1st in Large College Research Income.",
    media: "/media/research-infosource-hero-cover.jpg",
    mediaType: "image",
  },
  {
    slug: "ideas-to-impact",
    title: "Ideas to Impact",
    category: "Event Branding",
    year: "2026",
    description:
      "Visual identity for Ideas to Impact 2026 — social content, environmental design, and presentation materials.",
    media: "/media/image/i2i/Untitled%20design%20(1).png",
    mediaType: "image",
    fit: "contain",
    coverBackground: "#ffffff",
    coverInset: true,
  },
  {
    slug: "fhir-north",
    title: "FHIR North",
    category: "Event · Web Design",
    year: "2025",
    description: "Graphics and web experiences for FHIR North 2025, Canada's leading digital health conference.",
    media: "/media/fhir-north-hero.mp4",
    mediaType: "video",
    cover: "/media/fhir-north-hero-cover.jpg",
  },
  {
    slug: "waterloo-biofilter",
    title: "Waterloo Biofilter",
    category: "Brand Identity",
    year: "2026",
    description: "Brand identity and design system for a Canadian wastewater treatment company.",
    media: "/media/waterloo-biofilter/hero-card.jpg",
    mediaType: "image",
    /** Portrait crop for folder peeks so the full logo stays in frame. */
    peek: "/media/waterloo-biofilter/hero-peek.jpg",
  },
  {
    slug: "chh-annual-report",
    title: "CHH Annual Report",
    category: "Editorial Design",
    year: "2024",
    description: "Editorial design for CityHousing Hamilton’s 2024 Annual Report.",
    media: "/media/chh-annual-report/hero-card.jpg",
    mediaType: "image",
  },
  {
    slug: "icon-film-magazine",
    title: "ICON – Film Magazine",
    category: "Editorial Design",
    year: "2022",
    description: "Editorial magazine design exploring cinema culture and film storytelling.",
    media: "/media/icon-film-magazine/hero-card.jpg",
    mediaType: "image",
  },
  {
    slug: "classic-anime-magazine",
    title: "Classic Anime Magazine",
    category: "Editorial Design",
    year: "2024",
    description: "Editorial magazine design celebrating iconic anime storytelling.",
    media: "/media/classic-anime-magazine/hero-card.jpg",
    mediaType: "image",
  },
  {
    slug: "sweet-sunset",
    title: "Sweet Sunset",
    category: "Brand Identity · Freelance",
    year: "2023",
    description: "A modern, playful identity for a new Toronto coffee shop aimed at younger customers.",
    media: "/media/Mockup.webp",
    mediaType: "image",
  },
  {
    slug: "vot-coffee",
    title: "Vot Coffee",
    category: "Brand Identity · Freelance",
    year: "2023",
    description: "A fresh identity and packaging system for a new coffee brand and shop.",
    media: "/media/vot-coffee-hero-final.jpg",
    mediaType: "image",
  },
];

/** Still image suitable for folder peeks and thumbnails. */
export function workItemPreviewSrc(item: WorkItem): string {
  if (item.peek) return item.peek;
  if (item.cover) return item.cover;
  if (item.mediaType === "image") return item.media;
  return item.media;
}

export function getWorkItemsBySlugs(slugs: string[]): WorkItem[] {
  const bySlug = new Map(workItems.map((item) => [item.slug, item]));
  return slugs.flatMap((slug) => {
    const item = bySlug.get(slug);
    return item ? [item] : [];
  });
}

/** Prefer same-category siblings, then fill from the rest of the portfolio. */
export function getRecommendedWorkItems(currentSlug: string, limit = 3): WorkItem[] {
  const category = workCategories.find((entry) => entry.projectSlugs.includes(currentSlug));
  const sameCategory = (category?.projectSlugs ?? []).filter((slug) => slug !== currentSlug);
  const remaining = workItems
    .map((item) => item.slug)
    .filter((slug) => slug !== currentSlug && !sameCategory.includes(slug));
  return getWorkItemsBySlugs([...sameCategory, ...remaining].slice(0, limit));
}
