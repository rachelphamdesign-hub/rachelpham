/** Figma 347:24709 — food photography + illustrated sun characters */
const FOOD_COLLAGE_SRC =
  "/media/image/sweet%20sunset/Untitled%20design%20%281%29.gif";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Figma 347:24709 — full-bleed food collage (full image, no crop).
 */
export function SweetSunsetFoodCollageSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip border-y border-[var(--border-default)]`}
      style={{ background: "var(--bg-surface)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Sweet Sunset menu spread with illustrated sun characters over Vietnamese-inspired dishes"
        src={FOOD_COLLAGE_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none object-contain"
        draggable={false}
      />
    </section>
  );
}
