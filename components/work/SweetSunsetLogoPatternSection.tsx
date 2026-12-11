/** Circular logo pattern + sticker — transparent margins trimmed. */
const LOGO_PATTERN_SRC = "/media/sweet-sunset/logo-pattern.jpg";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed brand art — edge to edge, no letterboxing.
 */
export function SweetSunsetLogoPatternSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip bg-[#fff8ec] leading-none`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Sweet Sunset circular logo pattern and large sticker mockup"
        src={LOGO_PATTERN_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
        draggable={false}
      />
    </section>
  );
}
