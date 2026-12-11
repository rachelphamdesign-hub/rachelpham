export function SocialRobotsEntertainment() {
  return (
    <section aria-label="Entertainment Bot" className="bg-[#00030a] text-white">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-16 lg:px-16 lg:py-24">
        <div>
          <p className="text-[16px] font-medium text-white sm:text-[18px]">Product</p>
          <h2 className="mt-3 w-fit bg-[linear-gradient(90deg,#f08e28_0%,#fb9630_42%,#ba761d_100%)] bg-clip-text text-[36px] font-bold leading-[1.02] tracking-[-0.02em] text-transparent sm:text-[44px]">
            <span className="block">Entertainment</span>
            <span className="mt-2 block">Bot</span>
          </h2>
        </div>
        <p className="max-w-[640px] text-[15px] leading-[1.6] text-white/90 sm:text-[16px]">
          The robot provides fun and engaging activities for seniors, such as simple exercises, interactive games, and
          entertainment. It offers companionship and encourages participation, especially for seniors who feel lonely or
          are less comfortable interacting with others.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <iframe
            title="Entertainment Bot video"
            src="https://player.vimeo.com/video/1252536602?h=fb27f3ed77"
            className="absolute inset-0 size-full"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
