import Image from "next/image";

export function SocialRobotsMessage() {
  return (
    <section aria-label="Delivery Message Bot" className="bg-white text-[#373737]">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-16 lg:px-16 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-[#848484] sm:text-[18px]">Product</p>
          <h2 className="mt-3 text-[36px] font-bold leading-[1.02] tracking-[-0.02em] sm:text-[44px]">
            <span className="block w-fit bg-[linear-gradient(90deg,#7e2051_0%,#913a71_100%)] bg-clip-text text-transparent">
              Delivery
            </span>
            <span className="mt-1 block w-fit bg-[linear-gradient(90deg,#882e62_0%,#a75895_100%)] bg-clip-text text-transparent">
              Message Bot
            </span>
          </h2>
        </div>
        <p className="max-w-[640px] text-[15px] leading-[1.6] sm:text-[16px]">
          TEMI helps nurses send messages and reminders directly to patients&apos; rooms when they are busy with other
          tasks. It can also remind patients when it&apos;s time to take their medication, helping improve communication
          and save nurses time.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-12 lg:pb-24">
        <Image
          src="/media/social-robots/message-bot.png"
          alt="TEMI Delivery Message Bot with the message form and recipient picker"
          width={1478}
          height={1044}
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
