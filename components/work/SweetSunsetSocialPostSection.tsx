import Image from "next/image";

/** Local storefront / social post band under Sweet Sunset hero */
const SOCIAL_POST_IMAGE_SRC = "/media/Social-Post-Section.webp";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed image band under the case study hero — full image, no crop.
 */
export function SweetSunsetSocialPostSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip border-y border-[var(--border-default)]`}
      style={{ background: "var(--bg-surface)" }}
    >
      <Image
        alt="Sweet Sunset storefront and signage on College Street, Toronto"
        src={SOCIAL_POST_IMAGE_SRC}
        width={1280}
        height={706}
        className="block h-auto w-full object-contain object-center"
        sizes="(min-width: 1024px) calc(100vw - 276px), 100vw"
      />
    </section>
  );
}
