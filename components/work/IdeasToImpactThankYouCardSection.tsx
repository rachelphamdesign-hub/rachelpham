/** Thank-you bifold mockup — outside + inside spread (1920×1262) */
const BIFOLD_SRC = "/media/image/i2i/thank-you-bifold.png";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export function IdeasToImpactThankYouCardSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip bg-[#c8c8c8]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Ideas to Impact thank you card bifold mockup — outside covers and inside message spread"
        src={BIFOLD_SRC}
        width={1920}
        height={1262}
        decoding="async"
        className="pointer-events-none block h-auto w-full max-w-none select-none"
        draggable={false}
      />
    </section>
  );
}
