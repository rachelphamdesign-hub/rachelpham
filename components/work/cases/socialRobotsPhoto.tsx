import Image from "next/image";

export function SocialRobotsPhoto() {
  return (
    <section aria-label="Photo Bot" className="bg-white text-[#373737]">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-16 lg:px-16 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-[#878787] sm:text-[18px]">Product</p>
          <h2 className="mt-3 w-fit bg-[linear-gradient(90deg,#7a1a4b_0%,#90396f_48%,#ad609f_100%)] bg-clip-text text-[36px] font-bold leading-none tracking-[-0.02em] text-transparent sm:text-[44px]">
            Photo Bot
          </h2>
        </div>
        <p className="max-w-[640px] text-[15px] leading-[1.6] sm:text-[16px]">
          TEMI can move around events, take photos with guests, and print them instantly with customized photo frames.
          It creates fun, personalized keepsakes and helps people capture special moments together.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-12 lg:pb-24">
        <Image
          src="/media/social-robots/photo-bot.png"
          alt="TEMI Photo Bot screen with printed guest photos, and the robot taking photos at an event"
          width={1478}
          height={1156}
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
