/** Figma 376:25245 — slogan lockup on orange */
const SLOGAN_IMAGE_SRC =
  "/media/image/sweet%20sunset/slogan.png";

/**
 * Figma 376:25240 — #FBB040 band, centered slogan graphic (full image, no crop).
 */
export function SweetSunsetSloganBannerSection() {
  return (
    <section
      className="flex flex-col items-center justify-center border-b border-[var(--border-default)] px-6 py-16 sm:px-12 sm:py-20 lg:px-12 lg:py-[160px]"
      style={{ background: "#fbb040" }}
    >
      <div className="w-full max-w-[592px] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Good Food Makes Good Mood"
          src={SLOGAN_IMAGE_SRC}
          className="pointer-events-none block h-auto w-full max-w-none select-none object-contain"
          draggable={false}
        />
      </div>
    </section>
  );
}
