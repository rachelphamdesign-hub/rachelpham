import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";
import { WaterlooBiofilterReelsCarousel } from "@/components/work/WaterlooBiofilterReelsCarousel";
import { WaterlooCompactSeriesLiveLink } from "@/components/work/WaterlooCompactSeriesLiveLink";

const BASE = "/media/waterloo-biofilter";

const COVER = `${BASE}/hero.jpg`;

const FULL_BLEEDS = [
  {
    src: `${BASE}/logo-intro.mp4`,
    alt: "Waterloo Biofilter logo intro animation",
    video: true,
  },
  {
    src: `${BASE}/brand-01.png`,
    alt: "Waterloo Biofilter brand color palette — Midnight blue, Vivid blue, Golden yellow, and neutrals",
  },
  {
    src: `${BASE}/brand-typography.png`,
    alt: "Waterloo Biofilter typography — Lora for headlines and Open Sans for body text",
  },
  {
    src: `${BASE}/systems/01-systems-overview.jpg`,
    alt: "Waterloo Biofilter — six wastewater treatment systems comparison in a residential landscape",
  },
  {
    src: `${BASE}/systems/02-wastewater-flow.gif`,
    alt: "Waterloo Biofilter wastewater flow diagrams across Compact Series, Biofilter, Shed, Flat Bed, and HDPE systems",
  },
  {
    src: `${BASE}/systems/03-3d-models.jpg`,
    alt: "Waterloo Biofilter 3D system models and visualization",
  },
  {
    src: `${BASE}/systems/04-anaerobic-digester.jpg`,
    alt: "Anaerobic Digester Tank — 01",
  },
  {
    src: `${BASE}/systems/05-basket-biofilter.jpg`,
    alt: "Basket Biofilter — 02",
  },
  {
    src: `${BASE}/systems/06-flat-bed-biofilter.jpg`,
    alt: "Flat Bed Biofilter — 03",
  },
  {
    src: `${BASE}/systems/07-shed-biofilter.jpg`,
    alt: "Shed Biofilter — 04",
  },
  {
    src: `${BASE}/systems/08-bulk-plastic-biofilter.jpg`,
    alt: "Bulk Filled Plastic Biofilter — 05",
  },
  {
    src: `${BASE}/systems/09-bulk-concrete-biofilter.jpg`,
    alt: "Bulk Filled Concrete Biofilter — 06",
  },
  {
    src: `${BASE}/systems/10-compact-series.jpg`,
    alt: "Compact Series — 07",
  },
  {
    src: `${BASE}/systems/11-wastewater-treatment-process.jpg`,
    alt: "Wastewater Treatment Process — system configurations in a residential setting",
  },
  {
    src: `${BASE}/brand-02.png`,
    alt: "Waterloo Biofilter Instagram posts — smarter wastewater treatment and commercial applications",
  },
  {
    src: `${BASE}/marketing-materials.jpg`,
    alt: "Marketing Materials & Campaigns — Waterloo Biofilter visual identity overview",
  },
  {
    src: `${BASE}/brand-03.png`,
    alt: "Waterloo Biofilter brand guidelines — site photography applications",
  },
  {
    src: `${BASE}/brand-04.png`,
    alt: "Waterloo Biofilter installed system — green access lids on a lakeside lawn",
  },
  {
    src: `${BASE}/instagram-stories.jpg`,
    alt: "Waterloo Biofilter Instagram Stories — training session, commercial basket systems, and inspection post",
  },
  {
    src: `${BASE}/brand-05.png`,
    alt: "Waterloo Biofilter Instagram profile mockup with post grid and lifestyle photography",
  },
  {
    src: `${BASE}/trifold.jpg`,
    alt: "Waterloo Biofilter residential wastewater treatment DL trifold brochure mockup",
  },
  {
    src: `${BASE}/brand-08.png`,
    alt: "Waterloo Biofilter brand guidelines — system applications collage",
  },
  {
    src: `${BASE}/compact-series/site-install.jpg`,
    alt: "Compact Series residential install — green access lids integrated into a landscaped lawn",
  },
  {
    src: `${BASE}/compact-series/website-design.gif`,
    alt: "Website Design — Compact Series desktop mockup on iMac",
  },
  {
    src: `${BASE}/compact-series/website-screens.gif`,
    alt: "Compact Series website screens — hero, features, and exploded system view",
  },
  {
    src: `${BASE}/compact-series/brochure.jpg`,
    alt: "Compact Series print brochure panels — product overview, cottage country, and customer care",
  },
  {
    src: `${BASE}/compact-series/mobile.gif`,
    alt: "Compact Series mobile website mockups — explore and features screens",
  },
] as const;

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export default function WaterlooBiofilterCaseStudy({ project }: { project: ProjectMeta }) {
  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        {/* Full portrait cover on this page only — avoids cropping the logo */}
        <div className="relative w-full overflow-hidden bg-[#a6c9e5]">
          <Image
            src={COVER}
            alt={`${project.title} — brand logo over heritage building exterior`}
            width={1920}
            height={2000}
            priority
            sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
            className="block h-auto w-full object-contain object-center"
          />
        </div>

        <div className="mx-auto w-full max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[36px] lg:text-[42px]">
            {project.title}
          </h1>

          <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,200px)_minmax(0,180px)_minmax(0,1fr)] md:gap-x-10 lg:mt-16 lg:gap-x-16">
            <div className="space-y-8">
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Role</p>
                <ul className="mt-2 space-y-0.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {project.role.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Team</p>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">{project.team}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Timeline</p>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">{project.timeline}</p>
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Platform</p>
                <p className="mt-2 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {project.platform ?? "Brand & Print"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Overview</p>
              <div className="mt-2 space-y-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                <p>{project.overview}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex w-full flex-col gap-0 overflow-x-clip pb-24 sm:pb-28 lg:pb-32">
        {FULL_BLEEDS.map((item) => (
          <div key={item.src}>
            <div className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
              {item.src === `${BASE}/compact-series/website-design.gif` ? (
                <WaterlooCompactSeriesLiveLink imageSrc={item.src} imageAlt={item.alt} />
              ) : "video" in item && item.video ? (
                <video
                  src={item.src}
                  className="pointer-events-none block h-auto w-full max-w-none select-none"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={item.alt}
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.src}
                  alt={item.alt}
                  decoding="async"
                  className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
                  draggable={false}
                />
              )}
            </div>
            {item.src === `${BASE}/instagram-stories.jpg` ? (
              <WaterlooBiofilterReelsCarousel />
            ) : null}
          </div>
        ))}

        <div className={`${fullBleed} bg-[var(--bg-surface)] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16`}>
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <iframe
                title="Waterloo Biofilter YouTube video"
                src="https://www.youtube.com/embed/_U7JpMkRUWI?si=nGrn_3fCTUGB-DbK"
                className="absolute inset-0 size-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/best-practices-guidelines.jpg`}
            alt="Waterloo Biofilter septic system best practices and homeowner guidelines — plants, waste disposal, and maintenance checklists"
            decoding="async"
            className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
            draggable={false}
          />
        </div>

        <div className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/business-card.jpg`}
            alt="Waterloo Biofilter Service & Support card mockup"
            decoding="async"
            className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
            draggable={false}
          />
        </div>

        <div className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/brand-09.png`}
            alt="Waterloo Biofilter presentation deck overview — residential systems, comparisons, and thank you slide"
            decoding="async"
            className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
            draggable={false}
          />
        </div>
      </div>

      <WorkBackToWork variant="surface" />
    </>
  );
}
