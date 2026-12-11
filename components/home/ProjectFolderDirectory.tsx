"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { ProjectFolder } from "@/components/home/ProjectFolder";
import { workCategories } from "@/lib/workCategories";

export function ProjectFolderDirectory() {
  return (
    <section className="px-5 pb-24 pt-28 sm:px-8 lg:px-14 lg:pt-20">
      <div className="mx-auto max-w-[1100px]">
        <ScrollReveal>
          <header className="max-w-[920px]">
            <h1 className="text-[clamp(2.25rem,1.2rem+3.6vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.045em] text-[var(--text-primary)]">
              Hello! I&apos;m Rachel 👋
              <span className="block text-[var(--text-subtle)]">
                a web and graphic designer based in Ontario, Canada.
              </span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.55] text-[var(--text-muted)] sm:text-[16px]">
              Open a folder to explore projects by category.
            </p>
          </header>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-20 sm:grid-cols-2 lg:mt-24 lg:gap-x-16 lg:gap-y-24">
          {workCategories.map((category, index) => (
            <ScrollReveal key={category.slug} delay={(index % 2) * 0.08} className="overflow-visible">
              <ProjectFolder category={category} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
