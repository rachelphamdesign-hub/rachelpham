import Image from "next/image";

export function SocialRobotsConclusions() {
  return (
    <section aria-label="Conclusions" className="bg-[#00030a] text-white">
      <div className="mx-auto w-full max-w-[1080px] px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <h2 className="mx-auto w-fit bg-[linear-gradient(90deg,#f18e28_0%,#fc9731_42%,#c27a20_100%)] bg-clip-text text-center text-[36px] font-bold tracking-[-0.02em] text-transparent sm:text-[46px]">
          Conclusions
        </h2>
        <Image
          src="/media/social-robots/conclusions-cards.png"
          alt="Two conclusions: TEMI reduces loneliness for residents in long-term care, and more can be done to assist staff"
          width={1370}
          height={664}
          sizes="(min-width: 1080px) 960px, 100vw"
          className="mx-auto mt-10 h-auto w-full"
        />
        <div className="mx-auto mt-14 max-w-[760px] sm:mt-16">
          <h3 className="text-[18px] font-bold sm:text-[20px]">Recommendation</h3>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-[15px] leading-[1.55] text-white/90 sm:text-[16px]">
            <li>Residents in all neighbourhoods can experience the benefits TEMI has to offer</li>
            <li>Programs can be developed into TEMI to support staff in their day-to-day activities</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
