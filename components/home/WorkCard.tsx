"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import type { WorkItem } from "@/components/home/workItems";
import { LazyVideo } from "@/components/LazyVideo";

export function WorkCard({
  item,
  featured,
  priority,
}: {
  item: WorkItem;
  featured: boolean;
  priority: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverVideo = Boolean(item.cover && item.mediaType === "video" && !item.autoplayVideo);

  const playPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <Link
      href={`/work/${item.slug}`}
      className="group block focus-visible:outline-none"
      onMouseEnter={hoverVideo ? playPreview : undefined}
      onMouseLeave={hoverVideo ? stopPreview : undefined}
      onFocus={hoverVideo ? playPreview : undefined}
      onBlur={hoverVideo ? stopPreview : undefined}
    >
      <div
        className={clsx(
          "relative overflow-hidden rounded-2xl border transition-[box-shadow,transform] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-card-deep)] group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-action)]",
          featured ? "aspect-[16/9]" : "aspect-[4/3]",
        )}
        style={{
          background: item.coverBackground ?? (item.fit === "contain" ? "#fdfffc" : "var(--bg-surface)"),
          borderColor: "var(--border-default)",
        }}
      >
        {hoverVideo ? (
          item.fit === "contain" ? (
            <>
              <div className="absolute inset-x-0 top-[8%] h-[84%]">
                <Image
                  src={item.cover!}
                  alt={`${item.title} cover`}
                  fill
                  sizes={featured ? "(min-width: 1024px) 80vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                  priority={priority}
                  className="object-contain transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0"
                />
              </div>
              <video
                ref={videoRef}
                src={item.media}
                className="absolute inset-x-0 top-[8%] h-[84%] w-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${item.title} video preview`}
              />
            </>
          ) : (
            <>
              <Image
                src={item.cover!}
                alt={`${item.title} cover`}
                fill
                sizes={featured ? "(min-width: 1024px) 80vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                priority={priority}
                className="object-cover transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0"
              />
              <video
                ref={videoRef}
                src={item.media}
                className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${item.title} video preview`}
              />
            </>
          )
        ) : item.mediaType === "video" ? (
          <LazyVideo
            src={item.media}
            poster={item.cover}
            className={clsx(
              "absolute",
              item.fit === "contain"
                ? "inset-x-0 top-[10%] h-[80%] w-full object-contain"
                : "inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
            )}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            rootMargin="200px"
            aria-label={`${item.title} preview`}
          />
        ) : item.fit === "contain" ? (
          <div
            className={clsx(
              "absolute",
              item.coverScale
                ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                : item.coverInset
                  ? "inset-x-0 top-[12%] h-[76%]"
                  : "inset-0",
            )}
            style={
              item.coverScale
                ? { width: `${item.coverScale}%`, height: `${item.coverScale}%` }
                : undefined
            }
          >
            <Image
              src={item.media}
              alt={`${item.title} preview`}
              fill
              sizes="(min-width: 1024px) 30vw, 80vw"
              priority={priority}
              className="object-contain"
            />
          </div>
        ) : (
          <Image
            src={item.media}
            alt={`${item.title} preview`}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 80vw, 100vw"
                : "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            }
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        <span
          className="absolute right-4 top-4 flex size-10 translate-y-1 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M1 11L11 1M11 1H4M11 1V8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
            {item.category}
          </p>
          <h2
            className={clsx(
              "mt-1.5 font-semibold tracking-[-0.03em] text-[var(--text-primary)] transition-opacity group-hover:opacity-70",
              featured ? "text-[26px] sm:text-[32px]" : "text-[20px] sm:text-[22px]",
            )}
          >
            {item.title}
          </h2>
          <p
            className={clsx(
              "mt-1.5 text-[14px] leading-[1.55] text-[var(--text-muted)]",
              featured ? "max-w-none" : "max-w-[42rem]",
            )}
          >
            {item.description}
          </p>
        </div>
        <span className="shrink-0 pt-0.5 text-[12px] tabular-nums text-[var(--text-secondary)]">{item.year}</span>
      </div>
    </Link>
  );
}
