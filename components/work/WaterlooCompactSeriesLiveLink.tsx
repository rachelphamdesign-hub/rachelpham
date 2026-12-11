"use client";

import { useCallback, useState } from "react";

const COMPACT_SERIES_LIVE_URL = "https://compact-series-web-eta.vercel.app/" as const;
const BUBBLE_OFFSET_X = 18;

type Props = {
  imageSrc: string;
  imageAlt: string;
};

/**
 * Compact Series laptop mockup — opens the live site with a “View Live Website” hover bubble.
 */
export function WaterlooCompactSeriesLiveLink({ imageSrc, imageAlt }: Props) {
  const [bubble, setBubble] = useState({ show: false, x: 0, y: 0 });

  const onMouseEnter = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    setBubble({ show: true, x: e.clientX, y: e.clientY });
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    setBubble((prev) =>
      prev.show ? { show: true, x: e.clientX, y: e.clientY } : prev,
    );
  }, []);

  const onMouseLeave = useCallback(() => {
    setBubble((prev) => ({ ...prev, show: false }));
  }, []);

  return (
    <div className="relative z-10">
      <a
        href={COMPACT_SERIES_LIVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`block ${bubble.show ? "cursor-none" : "cursor-pointer"}`}
        onMouseEnter={onMouseEnter}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        aria-label="Open the Compact Series live website in a new tab"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={imageAlt}
          src={imageSrc}
          className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
          draggable={false}
        />
      </a>
      {bubble.show ? (
        <span
          aria-hidden
          className="pointer-events-none fixed z-[10000] select-none whitespace-nowrap rounded-full px-[18px] py-[10px] text-[13px] font-medium shadow-[0_8px_28px_rgba(0,0,0,0.2)]"
          style={{
            left: bubble.x + BUBBLE_OFFSET_X,
            top: bubble.y,
            transform: "translateY(-50%)",
            background: "var(--btn-primary-bg)",
            color: "var(--btn-primary-text)",
          }}
        >
          View Live Website
        </span>
      ) : null}
    </div>
  );
}
