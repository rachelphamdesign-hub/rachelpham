"use client";

import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { WorkProjectSections } from "@/components/work/cases/workProjectSections";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";

const COVER = "/media/applied-research-101-hero-cover.jpg";

export default function AppliedResearch101CaseStudy({ project }: { project: ProjectMeta }) {
  const experienceSection = project.sections?.find((section) => section.heading === "Experience & Impact");
  const rest = {
    ...project,
    sections: project.sections?.filter((section) => section.heading !== "Experience & Impact"),
  };

  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div className="relative aspect-[1024/566] w-full overflow-hidden bg-[#f4f4f5]">
          <Image
            src={COVER}
            alt="Applied Research 101 cover"
            fill
            priority
            sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
            className="object-contain object-center"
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
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Experience &amp; Impact</p>
              <div
                className="mt-2 space-y-4 text-[14px] leading-[1.6] text-[var(--text-secondary)] [&_a]:text-[var(--text-secondary)] [&_a]:underline [&_a]:decoration-[var(--border-subtle)] [&_a]:underline-offset-[3px] [&_a]:transition-opacity hover:[&_a]:opacity-85 [&_strong]:font-semibold [&_strong]:text-[var(--text-secondary)] [&_*]:text-[var(--text-secondary)]"
                dangerouslySetInnerHTML={{
                  __html: experienceSection?.bodyHtml ?? project.overview,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <WorkProjectSections project={rest} />
      <WorkBackToWork />
    </>
  );
}
