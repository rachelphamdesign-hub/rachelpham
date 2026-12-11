/** Animated business card mockup (front + back). */
const BUSINESS_CARDS_IMAGE_SRC = "/media/sweet-sunset/business-cards.gif";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed business cards GIF — edge to edge, no side padding.
 */
export function SweetSunsetBusinessCardsSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip border-y border-[var(--border-default)]`}
      style={{ background: "#fff8ec" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF */}
      <img
        alt="Sweet Sunset business cards — animated front and back with logo and contact details"
        src={BUSINESS_CARDS_IMAGE_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none object-contain"
        draggable={false}
      />
    </section>
  );
}
