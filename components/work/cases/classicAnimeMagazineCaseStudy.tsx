import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";

const BASE = "/media/classic-anime-magazine";

const COVER = `${BASE}/cover.jpg`;

const FULL_BLEEDS = [
  {
    src: `${BASE}/cover-stack.jpg`,
    alt: "Classic Anime Magazine cover stack mockup",
  },
  ...["2-3", "4-5", "6-7", "8-9", "10-11", "12-13", "14-15", "16-17", "18-19"].map((pair) => ({
    src: `${BASE}/spreads/${pair}.jpg`,
    alt: `Classic Anime Magazine — pages ${pair.replace("-", "–")}`,
  })),
  {
    src: `${BASE}/motion.gif`,
    alt: "Classic Anime Magazine motion graphic",
  },
  {
    src: `${BASE}/feature.jpg`,
    alt: "Classic Anime Magazine feature spread",
  },
] as const;

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export default function ClassicAnimeMagazineCaseStudy({ project }: { project: ProjectMeta }) {
  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div className="relative w-full overflow-hidden bg-[#d8d8d8]">
          <Image
            src={COVER}
            alt={`${project.title} — AKIRA magazine spread cover mockup`}
            width={808}
            height={632}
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
        {FULL_BLEEDS.map((item) => (
          <div key={item.src} className={`${fullBleed} overflow-x-clip bg-[var(--bg-surface)] leading-none`}>
            {"video" in item && item.video ? (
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
        ))}
      </div>

      <WorkBackToWork variant="surface" />
    </>
  );
}
