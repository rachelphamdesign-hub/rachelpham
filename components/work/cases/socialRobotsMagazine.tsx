import Image from "next/image";

export function SocialRobotsMagazine() {
  return (
    <section aria-label="Interconnected magazine feature" className="bg-white text-[#373737]">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.15fr)] lg:gap-12 lg:px-12 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-[#7e7e7e] sm:text-[18px]">Highlight</p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-[#953b77] sm:text-[44px]">
            Interconnected
            <br />
            Magazine Feature
          </h2>
          <div className="mt-6 max-w-[460px] space-y-4 text-[15px] leading-[1.6] sm:text-[16px]">
            <p>
              MEDIC is proud to be featured in the first issue of Interconnected, eMental Health International
              Collaborative (eMHIC)&apos;s magazine. Our article, &ldquo;Building digital bridges for mental
              wellbeing,&rdquo; highlights how MEDIC designs and develops digital health solutions that support
              caregivers, long-term care residents, and partners across the health system.
            </p>
            <p>
              The feature explores how human-centered design, ethical development practices, and real-world testing
              shape our work. It also shares insights from recent collaborations, including projects focused on reducing
              loneliness, improving emotional wellbeing, and strengthening digital supports for mental health.
            </p>
          </div>
          <a
            href="https://online.flippingbook.com/view/819332032/76/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-[15px] underline underline-offset-2 transition-opacity hover:opacity-70 sm:text-[16px]"
          >
            Read the full article on pages 76–77 of Interconnected
          </a>
        </div>
        <Image
          src="/media/social-robots/magazine-spread.png"
          alt="Interconnected magazine spread, Building digital bridges for mental wellbeing, pages 76 and 77"
          width={968}
          height={728}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
