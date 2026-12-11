/** Figma 271:20657 — event key art / social poster. */
const SOCIAL_POST_SRC =
  "/media/image/i2i/Untitled%20design%20%281%29.png";

/**
 * Figma 271:20657 — Ideas to Impact 2026 typography art on white.
 * Uses contain sizing so the wordmark and logo are never cropped.
 */
export function IdeasToImpactSocialGraphicSection() {
  return (
    <section className="bg-[var(--bg-surface)] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
      <div className="relative mx-auto w-full max-w-[1180px] overflow-visible">
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma MCP export */}
        <img
          alt="Ideas to Impact 2026 — Mohawk IDEAWORKS event branding typography"
          src={SOCIAL_POST_SRC}
          className="pointer-events-none mx-auto block h-auto w-full max-w-full object-contain object-center select-none"
          draggable={false}
        />
      </div>
    </section>
  );
}
