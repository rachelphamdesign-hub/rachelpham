/** Animated tote bags lineup. */
const TOTE_BAGS_IMAGE_SRC = "/media/sweet-sunset/tote-bags.gif";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed tote bags GIF — edge to edge, no side padding.
 */
export function SweetSunsetToteBagsSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip leading-none`}
      style={{ background: "#ffffff" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF */}
      <img
        alt="Sweet Sunset canvas tote bags with mascot and Good Food Makes Good Mood graphics"
        src={TOTE_BAGS_IMAGE_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
        draggable={false}
      />
    </section>
  );
}
