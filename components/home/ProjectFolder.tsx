"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { WorkCategory } from "@/lib/workCategories";
import { getWorkItemsBySlugs, workItemPreviewSrc } from "@/components/home/workItems";
import { APPLE_EASE } from "@/lib/motionPresets";

/**
 * Three project peeks — large sheets like the reference, fanned above the lip.
 */
const FLY_OUT = [
  {
    rest: { x: -48, y: 8, rotate: -8, scale: 1 },
    hover: { x: -58, y: -14, rotate: -11, scale: 1.02 },
    z: 4,
  },
  {
    rest: { x: 2, y: -2, rotate: 2, scale: 0.98 },
    hover: { x: 2, y: -22, rotate: 0, scale: 1.02 },
    z: 3,
  },
  {
    rest: { x: 50, y: 12, rotate: 10, scale: 0.95 },
    hover: { x: 60, y: -12, rotate: 13, scale: 1.01 },
    z: 2,
  },
] as const;

/**
 * Front flap (viewBox 250×183):
 * left/right/bottom flush with the back panel — no side gap.
 * Straight left edge → raised tab → curved dip → lower right shoulder.
 */
const FOLDER_FLAP_PATH =
  "M5 42C5 32 13 24 24 24H108C125 24 136 36 144 50C151 62 164 66 182 66H226C236.493 66 245 74.507 245 85V155C245 165.493 236.493 174 226 174H24C13.507 174 5 165.493 5 155V42Z";

const FOLDER_BACK_PATH =
  "M24 12H226C236.493 12 245 20.507 245 31V155C245 165.493 236.493 174 226 174H24C13.507 174 5 165.493 5 155V31C5 20.507 13.507 12 24 12Z";

function PeekCard({
  src,
  index,
  reducedMotion,
  contain,
}: {
  src?: string;
  index: number;
  reducedMotion: boolean;
  contain?: boolean;
}) {
  const pose = FLY_OUT[index] ?? FLY_OUT[1];

  return (
    <motion.div
      className="absolute left-1/2 top-0 aspect-[3/4] w-[42%] origin-bottom overflow-hidden rounded-[14px] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
      style={{ marginLeft: "-21%", zIndex: pose.z }}
      initial={false}
      variants={{
        rest: {
          x: pose.rest.x,
          y: pose.rest.y,
          rotate: pose.rest.rotate,
          scale: pose.rest.scale,
          opacity: 1,
        },
        hover: reducedMotion
          ? {
              x: pose.rest.x,
              y: pose.rest.y - 8,
              rotate: pose.rest.rotate,
              scale: 1,
              opacity: 1,
            }
          : {
              x: pose.hover.x,
              y: pose.hover.y,
              rotate: pose.hover.rotate,
              scale: pose.hover.scale,
              opacity: 1,
            },
      }}
      transition={{ duration: 0.55, ease: APPLE_EASE, delay: index * 0.03 }}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="220px"
          className={contain ? "object-contain p-1.5" : "object-cover object-top"}
          aria-hidden
        />
      ) : (
        <div className="flex h-full flex-col gap-2 bg-white px-3 py-3.5" aria-hidden>
          <span className="h-2 w-[70%] rounded-sm bg-[#d8d8dc]" />
          <span className="h-[5px] w-[88%] rounded-full bg-[#e4e4e8]" />
          <span className="h-[5px] w-[72%] rounded-full bg-[#e4e4e8]" />
          <span className="h-[5px] w-[56%] rounded-full bg-[#e4e4e8]" />
        </div>
      )}
    </motion.div>
  );
}

export function ProjectFolder({ category }: { category: WorkCategory }) {
  const reducedMotion = useReducedMotion() ?? false;
  const count = category.projectSlugs.length;
  const previewItems = getWorkItemsBySlugs(category.projectSlugs).slice(0, 3);
  const peeks = [0, 1, 2].map((i) => {
    const item = previewItems[i];
    return item
      ? { src: workItemPreviewSrc(item), contain: item.fit === "contain" }
      : { src: undefined, contain: false };
  });
  const gradId = `folder-grad-${category.slug}`;

  return (
    <Link
      href={`/work/category/${category.slug}`}
      className="group relative flex flex-col items-center overflow-visible outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-action)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-page)]"
    >
      <motion.div
        className="relative w-full max-w-[380px] select-none overflow-visible sm:max-w-[420px]"
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileFocus="hover"
      >
        <motion.div
          className="relative aspect-[250/183] w-full overflow-visible"
          variants={{
            rest: { y: 0 },
            hover: { y: reducedMotion ? 0 : -3 },
          }}
          transition={{ duration: 0.45, ease: APPLE_EASE }}
        >
          {/* Soft ground shadow */}
          <div
            className="pointer-events-none absolute inset-x-[10%] bottom-[-2%] z-0 h-[14%] rounded-[50%]"
            style={{
              background: "radial-gradient(ellipse at center, rgba(80,140,190,0.35) 0%, transparent 70%)",
              filter: "blur(14px)",
            }}
            aria-hidden
          />

          {/* Back panel — sky blue */}
          <svg
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
            viewBox="0 0 250 183"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden
          >
            <defs>
              <linearGradient id={`${gradId}-back`} x1="125" y1="12" x2="125" y2="174" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a8d0ec" />
                <stop offset="45%" stopColor="#7eb6e0" />
                <stop offset="100%" stopColor="#6aa6d4" />
              </linearGradient>
            </defs>
            <path
              d={FOLDER_BACK_PATH}
              fill={`url(#${gradId}-back)`}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
          </svg>

          {/* 3 project previews between back and flap — sized like reference sheets */}
          <div className="absolute inset-x-[8%] bottom-[22%] top-[-6%] z-[2] overflow-visible">
            {peeks.map((peek, index) => (
              <PeekCard
                key={`${category.slug}-peek-${index}`}
                src={peek.src}
                contain={peek.contain}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Front flap — frosted sky blue glass */}
          <svg
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            viewBox="0 0 250 183"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden
          >
            <defs>
              <linearGradient id={`${gradId}-flap`} x1="30" y1="28" x2="210" y2="178" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                <stop offset="22%" stopColor="rgba(188,220,242,0.72)" />
                <stop offset="55%" stopColor="rgba(120,185,230,0.78)" />
                <stop offset="100%" stopColor="rgba(90,160,210,0.88)" />
              </linearGradient>
            </defs>
            <path d={FOLDER_FLAP_PATH} fill={`url(#${gradId}-flap)`} />
            <path
              d={FOLDER_FLAP_PATH}
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="pointer-events-none absolute bottom-[10%] left-[10%] z-[6]">
            <span
              className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium tracking-[0.04em] text-white"
              style={{
                background: "rgba(255,255,255,0.22)",
                border: "1px solid rgba(255,255,255,0.45)",
              }}
            >
              {count === 0 ? "Soon" : `${count} project${count === 1 ? "" : "s"}`}
            </span>
          </div>
        </motion.div>
      </motion.div>

      <div className="mt-8 text-center">
        <h2 className="text-[17px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] transition-opacity duration-300 group-hover:opacity-65 sm:text-[18px]">
          {category.label}
        </h2>
        <p className="mx-auto mt-2 max-w-[260px] text-[13px] leading-[1.5] text-[var(--text-muted)]">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
