"use client";

import { useParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProject } from "@/lib/projects";

type WorkPageLoadingShellProps = {
  /** When set (e.g. About / Play / Contact), overrides slug-based titles. */
  title?: string;
  subtitle?: string;
};

export function WorkPageLoadingShell({ title: titleProp, subtitle: subtitleProp }: WorkPageLoadingShellProps = {}) {
  const params = useParams();
  const raw = params?.slug;
  const slug = typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : undefined;
  const project = slug ? getProject(slug) : undefined;
  const title = titleProp ?? project?.title ?? "Work";
  const isCaseStudy = !titleProp;

  return (
    <>
      <Header />
      <main
        className={isCaseStudy ? "relative overflow-x-clip pt-0" : "pt-28 sm:pt-32"}
        style={{ background: "var(--bg-page)" }}
        aria-busy="true"
        aria-live="polite"
      >
        {isCaseStudy ? (
          <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
            {/* Full-bleed hero placeholder — matches new case-study heroes */}
            <div className="relative aspect-[2.15/1] w-full animate-pulse bg-[var(--bg-page)]" />

            <div className="mx-auto w-full max-w-[1180px] px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
              <div
                className="h-9 w-[min(100%,28rem)] animate-pulse rounded-md sm:h-11"
                style={{ background: "var(--pill-badge-bg)" }}
                aria-hidden
              />
              <span className="sr-only">{title}</span>

              <div className="mt-14 grid gap-12 md:grid-cols-[200px_180px_minmax(0,1fr)] md:gap-x-10 lg:mt-16 lg:gap-x-16">
                <div className="space-y-8">
                  <div className="space-y-2">
                    <div className="h-4 w-12 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                    <div className="h-4 w-28 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                    <div className="h-4 w-24 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-12 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                    <div className="h-4 w-36 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="space-y-2">
                    <div className="h-4 w-16 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                    <div className="h-4 w-20 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-12 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                    <div className="h-4 w-24 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-28 animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  <div className="h-4 w-full animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  <div className="h-4 w-[92%] animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                  <div className="h-4 w-[85%] animate-pulse rounded" style={{ background: "var(--pill-badge-bg)" }} />
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="px-8 pb-20 sm:px-12 lg:px-16">
            <div className="mx-auto w-full max-w-[1120px]">
              <div
                className="h-10 w-[min(100%,20rem)] animate-pulse rounded-md"
                style={{ background: "var(--pill-badge-bg)" }}
                aria-hidden
              />
              <span className="sr-only">
                {title}
                {subtitleProp ? ` — ${subtitleProp}` : ""}
              </span>
              <div
                className="mt-8 h-[min(50vw,360px)] w-full animate-pulse rounded-2xl"
                style={{ background: "var(--bg-surface)" }}
              />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
