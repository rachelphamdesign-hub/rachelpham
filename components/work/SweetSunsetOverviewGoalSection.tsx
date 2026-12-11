/**
 * Goal section — Overview lives in the Social Robots–style hero.
 */
export function SweetSunsetOverviewGoalSection() {
  return (
    <section
      className="border-y border-solid px-6 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:pb-[161px] lg:pt-[131px]"
      style={{
        background: "var(--bg-surface)",
        borderColor: "rgba(210, 210, 215, 0.3)",
      }}
    >
      <div className="mx-auto w-full max-w-[1080px] text-left">
        <h2 className="text-[36px] font-semibold leading-9 tracking-[-0.6px] text-[var(--text-primary)]">Goal</h2>
        <div className="h-9 shrink-0" aria-hidden />
        <p className="text-[20px] font-normal leading-[32.5px] text-[var(--text-secondary)]">
          The goal is to shape Sweet Sunset into more than just a coffee shop—it&apos;s about building a brand
          people remember and want to come back to. By focusing on strong visuals, a clear identity, and a unique
          menu, the aim is to create a space that stands out in Toronto&apos;s café scene while still feeling
          approachable, relatable, and easy to love.
        </p>
      </div>
    </section>
  );
}
