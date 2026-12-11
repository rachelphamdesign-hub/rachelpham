/** Figma 495:1983 — packaging and merch tabletop mockup */
const PACKAGING_HERO_SRC =
  "/media/image/sweet%20sunset/Mockup.png";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Figma 495:1983 — full-bleed packaging mockup (full image, no crop).
 */
export function SweetSunsetPackagingMockupSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip border-y border-[var(--border-default)]`}
      style={{ background: "var(--bg-surface)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Sweet Sunset branded bags, boxes, and packaging mockups"
        src={PACKAGING_HERO_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none object-contain"
        draggable={false}
      />
    </section>
  );
}
