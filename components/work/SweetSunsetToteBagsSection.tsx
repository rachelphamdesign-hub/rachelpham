import { FullBleedMedia } from "@/components/OptimizedMedia";

/** Optimized tote bags lineup motion (MP4). */
const TOTE_BAGS_IMAGE_SRC = "/media/sweet-sunset/tote-bags.mp4";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed tote bags motion — edge to edge, no side padding.
 */
export function SweetSunsetToteBagsSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip leading-none`}
      style={{ background: "#ffffff" }}
    >
      <FullBleedMedia
        src={TOTE_BAGS_IMAGE_SRC}
        alt="Sweet Sunset canvas tote bags with mascot and Good Food Makes Good Mood graphics"
      />
    </section>
  );
}
