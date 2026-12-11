"use client";

import { useRef } from "react";
import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { IdeasToImpactSocialGraphicSection } from "@/components/work/IdeasToImpactSocialGraphicSection";
import { IdeasToImpactTalkTheatersSection } from "@/components/work/IdeasToImpactTalkTheatersSection";
import { IdeasToImpactAgendaVenueSection } from "@/components/work/IdeasToImpactAgendaVenueSection";
import { IdeasToImpactRobotPhotoboothSection } from "@/components/work/IdeasToImpactRobotPhotoboothSection";
import { IdeasToImpactAdditionalBrandApplicationsSection } from "@/components/work/IdeasToImpactAdditionalBrandApplicationsSection";
import { IdeasToImpactThankYouCardSection } from "@/components/work/IdeasToImpactThankYouCardSection";
import { IdeasToImpactCakeBrandSection } from "@/components/work/IdeasToImpactCakeBrandSection";
import { IdeasToImpactSocialMediaDesignSection } from "@/components/work/IdeasToImpactSocialMediaDesignSection";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";

const COVER = "/media/ideas-to-impact-hero-cover.jpg";
const VIDEO = "/media/ideas-to-impact-hero.mp4";

export default function IdeasToImpactCaseStudy({ project }: { project: ProjectMeta }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
  };

  const stop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <>
      <section className="overflow-x-clip bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div
          className="group relative aspect-[2.15/1] w-full overflow-hidden bg-[#0a0a0a]"
          onMouseEnter={play}
          onMouseLeave={stop}
          onFocus={play}
          onBlur={stop}
        >
          <Image
            src={COVER}
            alt="Ideas to Impact cover"
            fill
            priority
            sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
            className="object-cover object-center transition-opacity duration-500 group-hover:opacity-0"
          />
          <video
            ref={videoRef}
            src={VIDEO}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-label="Ideas to Impact video"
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
                  {project.platform ?? "—"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Overview</p>
              <div className="mt-2 space-y-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                <p>
                  After a five-year pause, Ideas to Impact 2026 returns with fresh energy and a renewed sense of
                  purpose. The event is all about celebrating how Mohawk College, industry partners, and the community
                  come together to create meaningful impact through applied research. It highlights five years of
                  innovation, collaboration, and shared success, while creating space to connect, reflect, and look
                  ahead. At its core, Ideas to Impact is about bringing people together and showing how great ideas can
                  grow into real-world change.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <IdeasToImpactSocialGraphicSection />
      <IdeasToImpactTalkTheatersSection />
      <IdeasToImpactAgendaVenueSection />
      <IdeasToImpactRobotPhotoboothSection />
      <IdeasToImpactAdditionalBrandApplicationsSection />
      <IdeasToImpactThankYouCardSection />
      <IdeasToImpactCakeBrandSection />
      <IdeasToImpactSocialMediaDesignSection />
      <WorkBackToWork variant="surface" />
    </>
  );
}
