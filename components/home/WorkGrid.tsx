"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { WorkProjectGrid } from "@/components/home/WorkProjectGrid";
import { workItems } from "@/components/home/workItems";

export function WorkGrid() {
  return (
    <section className="px-5 pb-24 pt-28 sm:px-8 lg:px-14 lg:pt-20">
      <div className="mx-auto max-w-[1280px]">
        <ScrollReveal>
          <header className="max-w-[920px]">
            <h1 className="text-[clamp(2.25rem,1.2rem+3.6vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.045em] text-[var(--text-primary)]">
              Hello! I&apos;m Rachel 👋
              <span className="block text-[var(--text-subtle)]">
                a web and graphic designer based in Ontario, Canada.
              </span>
            </h1>
          </header>
        </ScrollReveal>

        <div className="mt-14 lg:mt-20">
          <WorkProjectGrid items={workItems} featuredFirst />
        </div>
      </div>
    </section>
  );
}
