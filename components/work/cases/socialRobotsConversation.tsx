import Image from "next/image";

export function SocialRobotsConversation() {
  return (
    <section aria-label="Conversation Bot" className="bg-black text-white">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-16 lg:px-16 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-white sm:text-[18px]">Product</p>
          <h2 className="mt-3 w-fit bg-[linear-gradient(90deg,#e78924_0%,#d07f1e_42%,#b16f16_100%)] bg-clip-text text-[36px] font-bold leading-[1.02] tracking-[-0.02em] text-transparent sm:text-[44px]">
            <span className="block">Conversation</span>
            <span className="mt-2 block">Bot</span>
          </h2>
        </div>
        <p className="max-w-[640px] text-[15px] leading-[1.6] text-white/85 sm:text-[16px]">
          TEMI accompanies doctors during patient consultations, using voice recognition to record conversations and
          take notes. This allows doctors to reduce direct exposure to infectious patients while supporting safer and
          more efficient healthcare visits.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-12 lg:pb-24">
        <Image
          src="/media/social-robots/conversation-bot.png"
          alt="TEMI Conversation Bot calendar and doctor's note screens"
          width={2744}
          height={2952}
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
