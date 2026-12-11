"use client";

import { useEffect, useRef, useState } from "react";

const BASE = "/media/waterloo-biofilter/reels";

const REELS = [
  {
    id: "basket",
    src: `${BASE}/basket.mp4`,
    poster: `${BASE}/basket-poster.jpg`,
    title: "Basket Biofilter",
  },
  {
    id: "flat-bed",
    src: `${BASE}/flat-bed.mp4`,
    poster: `${BASE}/flat-bed-poster.jpg`,
    title: "Flat Bed Biofilter",
  },
  {
    id: "shed",
    src: `${BASE}/shed.mp4`,
    poster: `${BASE}/shed-poster.jpg`,
    title: "Shed Biofilter",
  },
  {
    id: "compact-series",
    src: `${BASE}/compact-series.mp4`,
    poster: `${BASE}/compact-series-poster.jpg`,
    title: "Compact Series",
  },
  {
    id: "hdpe-tank",
    src: `${BASE}/hdpe-tank.mp4`,
    poster: `${BASE}/hdpe-tank-poster.jpg`,
    title: "HDPE Tank Biofilter",
  },
] as const;

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export function WaterlooBiofilterReelsCarousel() {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  const goNext = () => setActive((i) => (i + 1) % REELS.length);
  const goPrev = () => setActive((i) => (i - 1 + REELS.length) % REELS.length);

  const toggleMusic = () => {
    setMuted((wasMuted) => {
      const nextMuted = !wasMuted;
      const video = activeVideoRef.current;
      if (video) {
        video.muted = nextMuted;
        void video.play().catch(() => {
          /* Playback may fail until gesture */
        });
      }
      return nextMuted;
    });
  };

  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video) return;

    video.muted = muted;

    const tryPlay = () => {
      void video.play().catch(() => {
        /* Autoplay may be blocked until gesture */
      });
    };

    if (video.readyState >= 2) {
      tryPlay();
      return;
    }

    video.addEventListener("canplay", tryPlay, { once: true });
    return () => video.removeEventListener("canplay", tryPlay);
  }, [active, muted]);

  return (
    <section
      className={`${fullBleed} overflow-x-clip bg-[#184f91]`}
      aria-label="Waterloo Biofilter Instagram Reels"
    >
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-4 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="relative flex h-[min(68vh,620px)] w-full items-center justify-center overflow-hidden">
          {REELS.map((reel, i) => {
            const rawOffset = i - active;
            const n = REELS.length;
            let offset = rawOffset;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;

            const isActive = offset === 0;
            const abs = Math.abs(offset);
            if (abs > 2) return null;

            const scale = isActive ? 1 : 0.78;
            const cardW = isActive ? "min(42vw, 280px)" : "min(34vw, 220px)";

            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  if (!isActive) setActive(i);
                }}
                aria-label={
                  isActive
                    ? `${reel.title} reel (playing)`
                    : `Play ${reel.title} reel`
                }
                aria-current={isActive ? "true" : undefined}
                className="absolute left-1/2 top-1/2 overflow-hidden rounded-[18px] bg-white shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                style={{
                  width: cardW,
                  aspectRatio: "9 / 16",
                  transform: `translate(calc(-50% + ${offset} * (min(38vw, 248px) + 1.25rem)), -50%) scale(${scale})`,
                  zIndex: isActive ? 20 : 10 - abs,
                  opacity: abs === 2 ? 0.72 : 1,
                  cursor: isActive ? "default" : "pointer",
                }}
              >
                {isActive ? (
                  <video
                    key={reel.id}
                    ref={activeVideoRef}
                    src={reel.src}
                    poster={reel.poster}
                    className="pointer-events-none h-full w-full object-cover"
                    muted={muted}
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={reel.poster}
                    alt=""
                    decoding="async"
                    loading="lazy"
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous reel"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronIcon dir="prev" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next reel"
            className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold tracking-[-0.01em] text-[#184f91] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition hover:bg-white/92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Next Reel
            <ChevronIcon dir="next" />
          </button>
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={muted ? "Turn on reel music" : "Turn off reel music"}
            aria-pressed={!muted}
            className="flex h-11 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 text-[14px] font-semibold tracking-[-0.01em] text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <SoundIcon muted={muted} />
            {muted ? "Music Off" : "Music On"}
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2" aria-hidden>
          {REELS.map((reel, i) => (
            <span
              key={reel.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-white" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChevronIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={dir === "prev" ? "rotate-180" : undefined}
    >
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M2.5 6.25h2.1L7.75 3.5v9L4.6 9.75H2.5V6.25Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m10.25 6.25 3 3m0-3-3 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M2.5 6.25h2.1L7.75 3.5v9L4.6 9.75H2.5V6.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10.1 6.1a2.6 2.6 0 0 1 0 3.8M11.85 4.35a5 5 0 0 1 0 7.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
