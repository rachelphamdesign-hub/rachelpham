/** Espresso + phin composite — transparent margins trimmed. */
const COFFEE_SPREAD_SRC = "/media/sweet-sunset/coffee-spread.jpg";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Wide lifestyle strip — edge to edge, no letterboxing.
 */
export function SweetSunsetCoffeeSpreadSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip leading-none`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Sweet Sunset espresso pour and Vietnamese phin coffee setup"
        src={COFFEE_SPREAD_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
        draggable={false}
      />
    </section>
  );
}
