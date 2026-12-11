import Image from "next/image";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["600"], display: "swap" });

const SF_PRO = { fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, BlinkMacSystemFont, system-ui, sans-serif' };

const swatches = [
  { main: "#94D288", tint: "#EAFFE7" },
  { main: "#FDD153", tint: "#FFF0C3" },
  { main: "#FF9494", tint: "#FFD8D8" },
  { main: "#ADAAFF", tint: "#DCDAFF" },
  { main: "#68ABF2", tint: "#CCE5FF" },
];

function SectionLabel({ children }: { children: string }) {
  return <h3 className="text-[20px] font-semibold text-[#9a9aa0] sm:text-[22px]">{children}</h3>;
}

export function SocialRobotsKeyVisual() {
  return (
    <section aria-label="TEMI identity system" className="bg-white">
      <div className="bg-[#00030a] text-white">
        <div className="mx-auto grid w-full max-w-[1080px] gap-8 px-8 py-16 sm:px-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="text-[16px] text-white/90">Identity System</p>
            <h2 className="mt-2 bg-[linear-gradient(90deg,#f6a03a_0%,#e48a2c_60%,#a1601c_100%)] bg-clip-text text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-transparent sm:text-[46px]">
              Key Visual
            </h2>
          </div>
          <p className="max-w-[520px] text-[15px] leading-[1.6] text-white/90 sm:text-[16px] lg:pt-1">
            Temi supports nurses in daily care while bringing companionship, happiness, and connection to older adults.
            Inspired by &ldquo;New Colours, New Life,&rdquo; the design uses bright, uplifting colours to bring energy
            and positivity into seniors&apos; everyday lives.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1080px] space-y-20 px-8 py-20 sm:px-12 lg:space-y-24 lg:px-16 lg:py-24">
        <div>
          <SectionLabel>Colour</SectionLabel>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {swatches.map((swatch) => (
              <li key={swatch.main} className="overflow-hidden rounded-[4px] text-[13px] text-[#1d1d1f]/80">
                <div className="flex h-[90px] items-end px-3 pb-3" style={{ backgroundColor: swatch.main }}>
                  {swatch.main}
                </div>
                <div className="flex h-[90px] items-end px-3 pb-3" style={{ backgroundColor: swatch.tint }}>
                  {swatch.tint}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionLabel>Typography</SectionLabel>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className={`${poppins.className} text-[40px] leading-none text-[#0b0b0f] sm:text-[48px]`}>Poppins</p>
              <p className="mt-5 text-[16px] font-medium text-[#7a1238]">Headlines / Display</p>
              <p className="mt-6 max-w-[380px] text-[15px] leading-[1.65] text-[#9a9aa0]">
                Poppins features rounded, bold letterforms that create a friendly, cheerful, and welcoming personality.
                It helps headlines stand out and makes key messages easy to notice.
              </p>
            </div>
            <div>
              <p className="text-[40px] font-semibold leading-none text-[#0b0b0f] sm:text-[48px]" style={SF_PRO}>
                SF Pro
              </p>
              <p className="mt-5 text-[16px] font-medium text-[#7a1238]">UI / Body Text</p>
              <p className="mt-6 max-w-[380px] text-[15px] leading-[1.65] text-[#9a9aa0]">
                SF Pro has a clean, modern, and functional appearance. Its simple letterforms and balanced spacing
                improve readability, making everyday information easy for older adults to understand.
              </p>
            </div>
          </div>
        </div>

        <div>
          <SectionLabel>Components</SectionLabel>
          <Image
            src="/media/social-robots/components.png"
            alt="TEMI UI components: button categories, icons, dropdown menu, checkbox, buttons, and dialogue screens"
            width={1660}
            height={1500}
            sizes="(min-width: 1080px) 960px, 100vw"
            className="mx-auto mt-10 h-auto w-full max-w-[860px]"
          />
        </div>
      </div>
    </section>
  );
}
