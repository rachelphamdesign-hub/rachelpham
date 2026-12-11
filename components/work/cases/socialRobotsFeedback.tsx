import Image from "next/image";

export function SocialRobotsFeedback() {
  return (
    <section aria-label="Qualitative feedback" className="bg-white">
      <div className="mx-auto w-full max-w-[1080px] px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <h2 className="text-center text-[34px] font-bold tracking-[-0.02em] text-[#9c4983] sm:text-[44px]">
          Qualitative Feedback
        </h2>
        <Image
          src="/media/social-robots/feedback-quotes.png"
          alt="Anonymous resident quotes about TEMI visits, music, and feeling happier"
          width={1410}
          height={1084}
          sizes="(min-width: 1080px) 960px, 100vw"
          className="mx-auto mt-10 h-auto w-full max-w-[860px]"
        />
        <h3 className="mt-14 text-center text-[28px] font-bold tracking-[-0.02em] text-[#111] sm:mt-16 sm:text-[34px]">
          Key takeaway
        </h3>
        <p className="mx-auto mt-8 max-w-[860px] text-center text-[26px] font-bold leading-[1.25] sm:text-[34px] lg:text-[38px]">
          <span className="text-[#c8c8c8]">TEMI does more than </span>
          <span className="text-[#800035]">provide companionship;</span>
          <br />
          <span className="text-[#c8c8c8]">it brings </span>
          <span className="text-[#800035]">happiness, meaningful connections,</span>
          <br />
          <span className="text-[#c8c8c8]">and a new </span>
          <span className="text-[#800035]">sense of joy</span>
          <span className="text-[#c8c8c8]"> to seniors&apos; lives.</span>
        </p>
      </div>
    </section>
  );
}
