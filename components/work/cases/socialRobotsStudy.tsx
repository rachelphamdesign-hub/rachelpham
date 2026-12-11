import Image from "next/image";
import type { ReactNode } from "react";

const CARD =
  "rounded-[18px] border border-white/25 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] px-7 py-5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md";

const ACCENT_CARD =
  "rounded-[18px] border border-[#d0457a]/60 bg-[linear-gradient(145deg,rgba(122,20,58,0.55),rgba(70,8,32,0.45))] px-7 py-5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md";

function StudyCard({ title, accent, children }: { title: string; accent?: boolean; children: ReactNode }) {
  return (
    <div className={accent ? ACCENT_CARD : CARD}>
      <p className="bg-[linear-gradient(180deg,#f2b35a_0%,#d97a2a_100%)] bg-clip-text text-[17px] font-bold text-transparent sm:text-[19px]">
        {title}
      </p>
      <div className="mt-3 text-[14px] leading-[1.65] text-white/95 sm:text-[15px]">{children}</div>
    </div>
  );
}

export function SocialRobotsStudy() {
  return (
    <section
      aria-label="TEMI clinical study"
      className="relative isolate min-h-[720px] overflow-hidden bg-black sm:min-h-[780px] lg:min-h-[860px]"
    >
      <Image
        src="/media/social-robots-temi-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70 lg:opacity-100"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(0,0,0,0.45)_72%,#000_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[28%] min-h-[140px] bg-gradient-to-b from-black via-black/85 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] min-h-[140px] bg-gradient-to-t from-black via-black/85 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-[1180px] gap-5 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)_minmax(0,330px)] lg:gap-x-8 lg:gap-y-6 lg:px-14 lg:py-40">
        <div className="space-y-5 lg:col-start-1 lg:space-y-7">
          <StudyCard title="Study design:">
            <p>Prospective cohort study</p>
          </StudyCard>
          <StudyCard title="Study location:">
            <p>
              Two neighbourhoods at St. Joseph&apos;s Lifecare Centre Brantford that had no prior exposure to the TEMI
              robot.
            </p>
          </StudyCard>
          <div className="flex items-center gap-5 pt-2 lg:pt-6">
            <div className="rounded-[18px] bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <Image
                src="/media/social-robots-temi-qr.png"
                alt="QR code linking to a video of TEMI in action"
                width={102}
                height={102}
                className="size-24 [image-rendering:pixelated] sm:size-[102px]"
              />
            </div>
            <p className="bg-[linear-gradient(180deg,#f2b35a_0%,#d97a2a_100%)] bg-clip-text text-[22px] font-bold leading-[1.1] text-transparent">
              TEMI in
              <br />
              action!
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-start-3 lg:space-y-7">
          <StudyCard title="Study period:">
            <p>16 weeks starting November 2023</p>
          </StudyCard>
          <StudyCard title="Study participants:">
            <p>6 residents, each receiving 20-minute unstructured sessions with TEMI 1-2 times per week</p>
          </StudyCard>
          <StudyCard title="Study outcomes:" accent>
            <ul className="list-disc space-y-1 pl-5">
              <li>Loneliness</li>
              <li>Perceived happiness and quality of life</li>
            </ul>
          </StudyCard>
        </div>
      </div>
    </section>
  );
}
