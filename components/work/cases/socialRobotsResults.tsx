import Image from "next/image";

const ACCENT_TEXT =
  "bg-[linear-gradient(90deg,#f6a03a_0%,#f29a35_55%,#8a5a1c_100%)] bg-clip-text text-transparent";

const PRE_BAR =
  "border border-[#ff3b8d]/70 bg-[linear-gradient(180deg,#f0177a_0%,#a0104f_55%,#4a0624_100%)]";
const POST_BAR =
  "border border-[#ffb55c]/70 bg-[linear-gradient(180deg,#f7a03c_0%,#c9772e_55%,#6e4317_100%)]";

type ChartProps = {
  ticks: number[];
  min: number;
  max: number;
  pre: number;
  post: number;
  label: string;
};

function BarChart({ ticks, min, max, pre, post, label }: ChartProps) {
  const pct = (value: number) => `${((value - min) / (max - min)) * 100}%`;

  return (
    <figure aria-label={label} className="flex w-full max-w-[380px] gap-4 text-white">
      <div className="relative h-[300px] w-8 text-[15px] text-white/80 sm:h-[320px]">
        {ticks.map((tick) => (
          <span key={tick} className="absolute right-0 translate-y-1/2 leading-none" style={{ bottom: pct(tick) }}>
            {tick.toFixed(1)}
          </span>
        ))}
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 w-px bg-white/30" aria-hidden />
        <div className="absolute -bottom-4 left-0 right-0 h-px bg-white/30" aria-hidden />
        <div className="flex h-[300px] items-end justify-end gap-5 pr-2 sm:h-[320px]">
          {[
            { value: pre, cls: PRE_BAR, name: "Pre-TEMI" },
            { value: post, cls: POST_BAR, name: "Post-TEMI" },
          ].map((bar) => (
            <div key={bar.name} className="flex h-full w-[58px] flex-col items-center justify-end">
              <span className="mb-3 text-[15px] font-semibold">{bar.value.toFixed(2)}</span>
              <div
                className={`w-full rounded-[8px] ${bar.cls}`}
                style={{ height: pct(bar.value) }}
                aria-label={`${bar.name}: ${bar.value}`}
              />
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

function Legend() {
  return (
    <div className="flex items-center gap-8 text-[17px] text-white">
      <span className="flex items-center gap-3">
        <span className={`size-7 rounded-[6px] ${PRE_BAR}`} aria-hidden />
        Pre-TEMI
      </span>
      <span className="flex items-center gap-3">
        <span className={`size-7 rounded-[6px] ${POST_BAR}`} aria-hidden />
        Post-TEMI
      </span>
    </div>
  );
}

function DashedArrow({ className, d }: { className: string; d: string }) {
  return (
    <svg viewBox="0 0 170 80" className={className} fill="none" aria-hidden>
      <path d={d} stroke="#d98a2c" strokeWidth="2" strokeDasharray="8 7" strokeLinecap="round" />
    </svg>
  );
}

export function SocialRobotsResults() {
  return (
    <section aria-label="TEMI study results" className="bg-[#04060c] text-white">
      <div className="relative">
        <Image
          src="/media/social-robots-seniors.jpg"
          alt="Two seniors smiling while using a tablet together"
          width={870}
          height={486}
          sizes="100vw"
          className="h-[340px] w-full object-cover object-[center_35%] sm:h-[440px] lg:h-[520px]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent"
          aria-hidden
        />
      </div>

      <div className="bg-[linear-gradient(180deg,#000_0%,#04060c_18%)]">
        <div className="mx-auto grid w-full max-w-[1080px] items-center gap-14 px-8 pb-24 pt-14 sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:pt-20">
          <div className="relative order-2 flex justify-center lg:order-1">
            <DashedArrow
              d="M8 6C30 50 90 72 160 64M148 56l12 8-12 8"
              className="absolute -top-14 left-[38%] hidden h-20 w-40 lg:block"
            />
            <BarChart label="Loneliness score before and after TEMI" ticks={[0, 0.5, 1, 1.5, 2]} min={0} max={2.2} pre={1.67} post={1.39} />
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[16px] text-white/90">Quantitative Feedback</p>
            <h3 className={`mt-5 text-[38px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[46px] ${ACCENT_TEXT}`}>
              Loneliness Pre
              <br />
              and Post-TEMI
            </h3>
            <ul className="mt-8 list-disc space-y-1 pl-5 text-[16px] leading-[1.6] text-white/95">
              <li>16.6% decrease in loneliness</li>
              <li>Not statistically significant (p=0.159).</li>
            </ul>
            <div className="mt-12 lg:mt-24">
              <Legend />
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-[1080px] items-center gap-14 px-8 pb-28 pt-10 sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:pt-16">
          <div>
            <h3 className={`text-[38px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[46px] ${ACCENT_TEXT}`}>
              Quality of Life Pre
              <br />
              and Post-TEMI
            </h3>
            <ul className="mt-8 list-disc space-y-1 pl-5 text-[16px] leading-[1.6] text-white/95">
              <li>Perceived quality of life increased 14.5%</li>
              <li>Statistically significant (p&lt;0.05).</li>
            </ul>
            <div className="mt-12 lg:mt-24">
              <Legend />
            </div>
          </div>

          <div className="relative flex justify-center pt-12">
            <DashedArrow
              d="M6 66C60 72 120 60 160 14M146 16l14-2-2 14"
              className="absolute -top-2 right-[6%] hidden h-20 w-44 lg:block"
            />
            <BarChart label="Quality of life score before and after TEMI" ticks={[3.2, 3.4, 3.6, 3.8, 4]} min={3.12} max={4.02} pre={3.46} post={3.96} />
          </div>
        </div>
      </div>
    </section>
  );
}
