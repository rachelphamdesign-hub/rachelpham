import type { ReactNode } from "react";

/** Research Infosource — portfolio gallery (Figma layout below Overview). */

const BASE = "/media/ranking_event_port";

const MEDIA = {
  titleBanner: `${BASE}/rankings-title-banner.png`,
  iconStrip: `${BASE}/icon-strip.png`,
  presentation: `${BASE}/presentation.png`,
  banner: `${BASE}/banner.png`,
  boothSpeaker: `${BASE}/booth-speaker-composite.png`,
  temiPrints: `${BASE}/temi-prints-composite.png`,
  cake: `${BASE}/cake-composite.png`,
  stickerPack: `${BASE}/sticker-pack.png`,
  pinTshirt: `${BASE}/pin-tshirt-composite.png`,
  digitalComms: `${BASE}/email.png`,
  notebooks: `${BASE}/Notebook%20Mockup.png`,
  socialPrimary: `${BASE}/social.png`,
  socialSecondary: `${BASE}/social%201.png`,
  eventCollage: `${BASE}/event-collage.png`,
} as const;

const cardShadow =
  "shadow-[0px_4px_24px_-1px_rgba(0,0,0,0.04),0px_2px_8px_-1px_rgba(0,0,0,0.02)] dark:shadow-[0px_4px_24px_-1px_rgba(0,0,0,0.35),0px_2px_8px_-1px_rgba(0,0,0,0.2)]";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

function FullBleedImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`${fullBleed} overflow-x-clip ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="pointer-events-none block h-auto w-full max-w-none select-none"
        draggable={false}
      />
    </div>
  );
}

function Frame({
  src,
  alt,
  className = "",
  rounded = "rounded-[32px]",
  imgClassName = "h-auto w-full",
}: {
  src: string;
  alt: string;
  className?: string;
  rounded?: string;
  imgClassName?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-[var(--border-subtle)] ${rounded} ${cardShadow} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`pointer-events-none block select-none ${imgClassName}`}
        draggable={false}
      />
    </div>
  );
}

function SectionShell({
  children,
  className = "",
  innerClassName = "max-w-[980px]",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section className={`px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24 xl:px-[150px] ${className}`}>
      <div className={`mx-auto ${innerClassName}`}>{children}</div>
    </section>
  );
}

export function ResearchInfosourcePortfolioSection() {
  return (
    <>
      <div className="flex w-full flex-col gap-0 overflow-x-clip">
        <FullBleedImage
          src={MEDIA.titleBanner}
          alt="We are proud to be #1 among Ontario Applied Research Colleges — celebration title graphic"
          className="bg-white"
        />
        <FullBleedImage
          src={MEDIA.iconStrip}
          alt="Mohawk IDEAWORKS research theme icon strip — AI, sustainability, robotics, and engineering"
          className="bg-white"
        />
        <FullBleedImage
          src={MEDIA.banner}
          alt="Research Infosource Rankings Celebration agenda and roll-up banner — #1 Applied Research College in Ontario"
          className="bg-[var(--pill-badge-bg)]"
        />
        <FullBleedImage
          src={MEDIA.boothSpeaker}
          alt="IDEAWORKS booth with #1 rankings banner beside speaker at podium during the celebration"
          className="bg-[var(--bg-page)]"
        />
        <FullBleedImage
          src={MEDIA.notebooks}
          alt="Mohawk IDEAWORKS branded notebook mockups with icon grid artwork"
          className="bg-[var(--pill-badge-bg)]"
        />
        <FullBleedImage
          src={MEDIA.temiPrints}
          alt="Temi robot photo screen with IDEAWORKS rankings print frames and sample event photos"
          className="bg-white"
        />
        <FullBleedImage
          src={MEDIA.cake}
          alt="IDEAWORKS rankings celebration cupcake cake — guest taking a cupcake and overhead view of the design"
          className="bg-[var(--bg-page)]"
        />
        <FullBleedImage
          src={MEDIA.stickerPack}
          alt="Mohawk IDEAWORKS sticker pack designs and retail bag mockup"
          className="bg-[var(--pill-badge-bg)]"
        />
        <FullBleedImage
          src={MEDIA.pinTshirt}
          alt="IDEAWORKS enamel pin and branded t-shirt with Applied Research that Matters graphic"
          className="bg-[var(--bg-page)]"
        />
        <FullBleedImage
          src={MEDIA.digitalComms}
          alt="LinkedIn banner and email signature mockups for Mohawk IDEAWORKS rankings celebration"
          className="bg-[var(--bg-page)]"
        />
      </div>

      <SectionShell className="bg-[var(--bg-surface)]">
        <h2 className="mb-8 text-[36px] font-bold leading-10 tracking-[-0.9px] text-[var(--text-primary)] sm:mb-10">
          Social Media Design
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <Frame
            src={MEDIA.socialPrimary}
            alt="LinkedIn post — A Proud Moment Worth Celebrating with event photography collage"
          />
          <Frame
            src={MEDIA.socialSecondary}
            alt="Social graphic celebrating #1 Applied Research College in Ontario ranking"
          />
        </div>
      </SectionShell>

      <div className="flex w-full flex-col gap-0 overflow-x-clip pb-24 sm:pb-28 lg:pb-32">
        <FullBleedImage
          src={MEDIA.presentation}
          alt="Collage of Research Infosource Rankings Celebration presentation slides"
          className="bg-[var(--bg-surface)]"
        />
        <FullBleedImage
          src={MEDIA.eventCollage}
          alt="Research Infosource Rankings Celebration event photography collage — cake, guests, group photo, and speaker"
          className="bg-[#660033]"
        />
      </div>
    </>
  );
}
