import { FullBleedMedia } from "@/components/OptimizedMedia";

/** Optimized business card mockup motion (MP4). */
const BUSINESS_CARDS_IMAGE_SRC = "/media/sweet-sunset/business-cards.mp4";
/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed business cards motion — edge to edge, no side padding.
 */
export function SweetSunsetBusinessCardsSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip border-y border-[var(--border-default)]`}
      style={{ background: "#fff8ec" }}
    >
      <FullBleedMedia
        src={BUSINESS_CARDS_IMAGE_SRC}
        alt="Sweet Sunset business cards — animated front and back with logo and contact details"
        className="pointer-events-none block h-auto w-full max-w-none select-none object-contain"
      />
    </section>
  );
}
