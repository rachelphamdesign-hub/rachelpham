"use client";

import { useRef } from "react";
import Image from "next/image";
import type { ProjectMeta } from "@/lib/projects";
import { WorkProjectSections } from "@/components/work/cases/workProjectSections";
import { WorkBackToWork } from "@/components/work/cases/workBackToWork";
import { SocialRobotsResearch } from "@/components/work/cases/socialRobotsResearch";
import { SocialRobotsStudy } from "@/components/work/cases/socialRobotsStudy";
import { SocialRobotsResults } from "@/components/work/cases/socialRobotsResults";
import { SocialRobotsCoreValue } from "@/components/work/cases/socialRobotsCoreValue";
import { SocialRobotsKeyVisual } from "@/components/work/cases/socialRobotsKeyVisual";
import { SocialRobotsTranslate } from "@/components/work/cases/socialRobotsTranslate";
import { SocialRobotsPhoto } from "@/components/work/cases/socialRobotsPhoto";
import { SocialRobotsIllustration } from "@/components/work/cases/socialRobotsIllustration";
import { SocialRobotsMessage } from "@/components/work/cases/socialRobotsMessage";
import { SocialRobotsConversation } from "@/components/work/cases/socialRobotsConversation";
import { SocialRobotsTour } from "@/components/work/cases/socialRobotsTour";
import { SocialRobotsEntertainment } from "@/components/work/cases/socialRobotsEntertainment";
import { SocialRobotsFeedback } from "@/components/work/cases/socialRobotsFeedback";
import { SocialRobotsConclusions } from "@/components/work/cases/socialRobotsConclusions";
import { SocialRobotsMagazine } from "@/components/work/cases/socialRobotsMagazine";

const COVER = "/media/social-robots-cover.jpg";
const VIDEO = "/media/social-robots-hero.mp4";

export default function SocialRobotsCaseStudy({ project }: { project: ProjectMeta }) {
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

  const rest = {
    ...project,
    sections: project.sections?.filter(
      (section) =>
        section.heading !== "Experience & Impact" && section.heading !== "Interconnected Magazine Feature",
    ),
  };

  return (
    <>
      <section className="bg-[var(--bg-surface)] pt-16 lg:pt-0">
        <div
          className="group relative aspect-[2.15/1] w-full overflow-hidden bg-[#e8eaee]"
          onMouseEnter={play}
          onMouseLeave={stop}
          onFocus={play}
          onBlur={stop}
        >
          <Image
            src={COVER}
            alt="Social Robots cover"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_38%] transition-opacity duration-500 group-hover:opacity-0"
          />
          <video
            ref={videoRef}
            src={VIDEO}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover object-[center_38%] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-label="Social Robots video"
          />
        </div>

        <div className="mx-auto w-full max-w-[1180px] px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[36px] lg:whitespace-nowrap lg:text-[42px]">
            Social Robots - An AI Based Solution to Loneliness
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
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Experience &amp; Impact</p>
              <div className="mt-2 space-y-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                <p>
                  One of my favourite projects was TEMI, an autonomous AI assistant robot designed to help people stay
                  connected with family, friends, and online services.
                </p>
                <p>
                  I collaborated with programmers from the{" "}
                  <a
                    href="https://ideaworks.mohawkcollege.ca/research-centre/m-health-e-health-development-and-innovation-centre-medic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                  >
                    MEDIC team
                  </a>{" "}
                  to design TEMI&apos;s UX and product flows as part of a six-month clinical study at{" "}
                  <a
                    href="https://www.sjlc.ca/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                  >
                    St. Joseph&apos;s Lifecare Centre Brantford
                  </a>{" "}
                  in 2023–2024.
                </p>
                <p>
                  Designing for elderly residents challenged me to make every interaction simple, intuitive, and
                  accessible. Through user testing, I learned to consider not only usability but also emotional needs,
                  which led to features like AI-powered translation for more natural, multilingual conversations.
                </p>
                <p>
                  This project showed me how thoughtful design can go beyond functionality to create meaningful human
                  connections. It strengthened my UX skills, collaboration, and empathy as a designer.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Image
          src="/media/social-robots-screen.jpg"
          alt="TEMI home screen with Interact, Activities, and Round"
          width={1024}
          height={576}
          className="h-auto w-full"
          sizes="100vw"
        />

        <SocialRobotsResearch />
        <SocialRobotsStudy />
        <SocialRobotsResults />
        <SocialRobotsCoreValue />
        <SocialRobotsKeyVisual />
        <SocialRobotsTranslate />
        <SocialRobotsPhoto />
        <SocialRobotsIllustration />
        <SocialRobotsMessage />
        <SocialRobotsConversation />
        <SocialRobotsTour />
        <SocialRobotsEntertainment />
        <SocialRobotsFeedback />
        <SocialRobotsConclusions />
        <SocialRobotsMagazine />
        <Image
          src="/media/social-robots/gallery.png"
          alt="Photos of TEMI with residents, staff, and visitors"
          width={1920}
          height={1080}
          className="h-auto w-full bg-black"
          sizes="100vw"
        />
      </section>

      <WorkProjectSections project={rest} />
      <WorkBackToWork />
    </>
  );
}
