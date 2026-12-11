"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { WorkCard } from "@/components/home/WorkCard";
import type { WorkItem } from "@/components/home/workItems";

export function WorkProjectGrid({
  items,
  featuredFirst = false,
}: {
  items: WorkItem[];
  featuredFirst?: boolean;
}) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
      {items.map((item, index) => {
        const featured = featuredFirst && index === 0;
        return (
          <ScrollReveal
            key={item.slug}
            delay={featured ? 0 : (index % 2) * 0.08}
            className={featured ? "md:col-span-2" : undefined}
          >
            <WorkCard item={item} featured={featured} priority={index < 3} />
          </ScrollReveal>
        );
      })}
    </div>
  );
}
