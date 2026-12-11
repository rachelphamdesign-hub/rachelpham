/** Cake photo + Ideas to Impact brand lockup composite (1700×1100) */
const COMPOSITE_SRC = "/media/image/i2i/cake-brand-composite.png";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export function IdeasToImpactCakeBrandSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip bg-white`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Ideas to Impact branded cake display beside Mohawk IDEAWORKS event logo lockup"
        src={COMPOSITE_SRC}
        width={1700}
        height={1100}
        decoding="async"
        className="pointer-events-none block h-auto w-full max-w-none select-none"
        draggable={false}
      />
    </section>
  );
}
