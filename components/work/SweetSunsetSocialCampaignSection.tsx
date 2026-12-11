import { FullBleedMedia } from "@/components/OptimizedMedia";

/** Optimized Instagram profile + tiles collage (MP4). */
const SOCIAL_CAMPAIGN_SRC = "/media/sweet-sunset/social-campaign.mp4";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

/**
 * Full-bleed social campaign motion — edge to edge, no side padding.
 */
export function SweetSunsetSocialCampaignSection() {
  return (
    <section
      className={`${fullBleed} overflow-x-clip leading-none`}
      style={{ background: "#FEF9EF" }}
    >
      <FullBleedMedia
        src={SOCIAL_CAMPAIGN_SRC}
        alt="Sweet Sunset Instagram profile mockup and social media post tiles"
      />
    </section>
  );
}
