import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";

const OVERVIEW =
  "Sweet Sunset is a fresh take on the café experience in Toronto, bringing together the bold, familiar taste of Vietnamese coffee with the soft, comforting breakfast culture of Da Lat. The space is designed to feel warm and inviting, but still modern and visually appealing—something that naturally draws in a younger crowd. It's a place where people can slow down, enjoy something different, and feel connected to both culture and community without it feeling too traditional or formal.";

/** Hero layout matched to Social Robots — full-bleed media, title + meta grid below. */
export function SweetSunsetRefinedHero({ project }: { project: ProjectMeta }) {
  return (
    <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
      <div className="relative w-full overflow-hidden bg-[#f0eeec]">
        <Image
          src={project.heroImage || "/media/Mockup.webp"}
          alt={`${project.title} — brand packaging and identity mockups`}
          width={4500}
          height={3200}
          priority
          sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
          className="block h-auto w-full object-contain object-center"
          draggable={false}
        />
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[36px] lg:text-[42px]">
          {project.title}
        </h1>

        <div className="mt-14 grid gap-12 md:grid-cols-[200px_180px_minmax(0,1fr)] md:gap-x-10 lg:mt-16 lg:gap-x-16">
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
              <p>{OVERVIEW}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
