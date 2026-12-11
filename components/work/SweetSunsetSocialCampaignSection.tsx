/** Animated Instagram profile + tiles collage. */
const SOCIAL_CAMPAIGN_SRC = "/media/sweet-sunset/social-campaign.gif";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed social campaign GIF — edge to edge, no side padding.
 */
export function SweetSunsetSocialCampaignSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip leading-none`}
      style={{ background: "#FEF9EF" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF */}
      <img
        alt="Sweet Sunset Instagram profile mockup and social media post tiles"
        src={SOCIAL_CAMPAIGN_SRC}
        className="pointer-events-none block h-auto w-full max-w-none select-none align-top"
        draggable={false}
      />
    </section>
  );
}
