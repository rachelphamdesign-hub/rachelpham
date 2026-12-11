import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { ResearchInfosourcePortfolioSection } from "@/components/work/ResearchInfosourcePortfolioSection";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";

const COVER = "/media/research-infosource-hero-cover.jpg";

const IDEAWORKS_RANKINGS_URL =
  "https://ideaworks.mohawkcollege.ca/mohawk-college-ranked-2nd-nationally-1st-provincially-in-applied-research/" as const;

export default function ResearchInfosourceCaseStudy({ project }: { project: ProjectMeta }) {
  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div className="relative w-full overflow-hidden bg-[#1a1a1a]">
          <Image
            src={COVER}
            alt={`${project.title} — Mohawk IDEAWORKS #1 venue screen mockup`}
            width={1600}
            height={1070}
            priority
            sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
            className="block h-auto w-full"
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
                  {project.platform ?? "In-person"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Overview</p>
              <div className="mt-2 space-y-4 text-[14px] leading-[1.6] text-[var(--text-secondary)] [&_a]:underline [&_a]:decoration-[var(--border-subtle)] [&_a]:underline-offset-[3px] [&_a]:transition-opacity hover:[&_a]:opacity-85">
                <p>
                  I supported the rebranding and visual design for a celebratory event recognizing{" "}
                  <a href={IDEAWORKS_RANKINGS_URL} target="_blank" rel="noopener noreferrer">
                    Mohawk College IDEAWORKS&apos; achievement of ranking 2nd nationally and 1st provincially in
                    applied research
                  </a>
                  .
                </p>
                <p>
                  My role focused on developing a cohesive and engaging visual identity applied across multiple
                  touchpoints, including event graphics, presentation design, and social media content.
                </p>
                <p>
                  In addition to design work, I contributed to the overall event experience by assisting with on-site
                  logistics and coordination, helping ensure the celebration ran smoothly for guests and stakeholders. I
                  also captured and edited video content to document the event and support post-event communications.
                </p>
                <p>
                  Through this project, I strengthened my skills in maintaining brand consistency, working under
                  fast-paced production timelines, and collaborating across teams to deliver a unified event presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResearchInfosourcePortfolioSection />
      <WorkBackToWork variant="surface" />
    </>
  );
}
