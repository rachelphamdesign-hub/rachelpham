/**
 * CashPay case study — shared spacing aligned with `design-system.json` `spacing`
 * (Tailwind scale: 1 = 4px). Use inside components only; section-to-section rhythm
 * stays in `app/work/[slug]/page.tsx`.
 */
export const cashpayInsetX = "px-6 sm:px-8";
/** Primary card / panel padding (~48px) */
export const cashpayCardPad = "p-11 sm:p-12";
/** Space between major vertical blocks (32–40px) */
export const cashpayBlockGap = "gap-8 lg:gap-10";
/** Looser vertical stacks (40–48px) */
export const cashpayBlockGapL = "gap-10 lg:gap-12";
/** Title → body / intro paragraph */
export const cashpayTitleToBody = "mt-8 sm:mt-10";
/**
 * Full-bleed across the main content column (not under the fixed sidebar).
 * Prefer this over raw `w-screen` so the page does not grow horizontal scroll.
 */
export const cashpayFullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";
