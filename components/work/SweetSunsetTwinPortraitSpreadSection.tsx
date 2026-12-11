/** Dual portrait lifestyle strip — transparent margins trimmed. */
const TWIN_PORTRAIT_SRC = "/media/sweet-sunset/twin-portrait.jpg";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed lifestyle photography — edge to edge, no letterboxing.
 */
export function SweetSunsetTwinPortraitSpreadSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip leading-none`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Sweet Sunset branded t-shirts — pocket logo and large back graphic in a café setting"
        src={TWIN_PORTRAIT_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
        draggable={false}
      />
    </section>
  );
}
