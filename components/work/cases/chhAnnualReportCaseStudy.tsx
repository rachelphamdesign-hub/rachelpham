import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";

const BASE = "/media/chh-annual-report";

const COVER = `${BASE}/cover.jpg`;

const FULL_BLEEDS = [
  {
    src: `${BASE}/report-cover.jpg`,
    alt: "CityHousing Hamilton 2024 Annual Report cover",
  },
  {
    src: `${BASE}/presentation-01.jpg`,
    alt: "CHH Annual Report — table of contents and land acknowledgement spread",
  },
  {
    src: `${BASE}/property-beautification.jpg`,
    alt: "CHH Annual Report — Property Beautification pages 14–15",
  },
  {
    src: `${BASE}/tagline.jpg`,
    alt: "Real Stories. Meaningful Impact. Stronger Communities.",
  },
  {
    src: `${BASE}/presentation-02.jpg`,
    alt: "CHH Annual Report — tenant administration, maintenance, and portfolio spreads",
  },
  {
    src: `${BASE}/asset-renewal.jpg`,
    alt: "CHH Annual Report — Asset Renewal and environmental impact pages 28–29",
  },
  {
    src: `${BASE}/presentation-03.jpg`,
    alt: "CHH Annual Report — interior spreads overview grid",
  },
  {
    src: `${BASE}/presentation-04.jpg`,
    alt: "CHH Annual Report — CEO letter, tenants first team, and building for the future spreads",
  },
  {
    src: `${BASE}/banner-flag.jpg`,
    alt: "CHH Annual Report 2024 — street banner flag mockups",
  },
  {
    src: `${BASE}/outdoor-ads.jpg`,
    alt: "CHH Annual Report 2024 — outdoor poster and transit billboard mockups",
  },
  {
    src: `${BASE}/poster-alt.jpg`,
    alt: "CHH Annual Report 2024 — transit shelter poster mockup",
  },
  {
    src: `${BASE}/social-carousel.jpg`,
    alt: "CHH Annual Report 2024 — Instagram carousel social campaign",
  },
  {
    src: `${BASE}/presentation.gif`,
    alt: "CHH Annual Report 2024 — interactive digital report scroll preview",
  },
] as const;

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export default function ChhAnnualReportCaseStudy({ project }: { project: ProjectMeta }) {
  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div className="relative w-full overflow-hidden bg-[#001b44]">
          <Image
            src={COVER}
            alt={`${project.title} — annual report spread collage`}
            width={2880}
            height={1620}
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
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Tools</p>
                <ul className="mt-2 space-y-0.5 text-[14px] leading-6 text-[var(--text-secondary)]">
                  {project.tools.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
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
        {FULL_BLEEDS.map(({ src, alt }) => (
          <div key={src} className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              decoding="async"
              className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
              draggable={false}
            />
          </div>
        ))}
      </div>

      <WorkBackToWork variant="surface" />
    </>
  );
}
