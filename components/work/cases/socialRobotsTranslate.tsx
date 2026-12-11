export function SocialRobotsTranslate() {
  return (
    <section aria-label="Translate Bot" className="bg-[#00030a] text-white">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-20 lg:px-16 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-white sm:text-[18px]">Product</p>
          <h2 className="mt-3 w-fit bg-[linear-gradient(90deg,#f5a033_0%,#e08a28_42%,#9a6818_100%)] bg-clip-text text-[36px] font-bold leading-none tracking-[-0.02em] text-transparent sm:text-[44px]">
            Translate Bot
          </h2>
        </div>
        <p className="max-w-[520px] text-[15px] leading-[1.6] text-white/90 sm:text-[16px]">
          TEMI uses AI-powered voice recognition to listen and translate conversations into different languages in real
          time. It helps patients who speak different languages communicate more easily with nurses and doctors, making
          healthcare more accessible and comfortable.
        </p>
      </div>

      <video
        src="/media/social-robots-translate.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="h-auto w-full"
        aria-label="TEMI Translate Bot translating a conversation from English to Spanish"
      />
    </section>
  );
}
