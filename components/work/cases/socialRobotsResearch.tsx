const stats = [
  {
    value: "19%",
    size: 148,
    text: "text-[34px]",
    label: "Of Canadian seniors aged 65+ experienced loneliness.",
    labelClass: "text-[17px] font-semibold",
  },
  {
    value: "23%",
    size: 92,
    text: "text-[22px]",
    label: "Senior women",
    labelClass: "text-[18px] font-semibold",
  },
  {
    value: "15%",
    size: 92,
    text: "text-[22px]",
    label: "Senior men",
    labelClass: "text-[18px] font-semibold",
  },
] as const;

const points = [
  {
    side: "right" as const,
    icon: "people" as const,
    text: "Older adults experience increased loneliness and feelings of social isolation due to loss of social interactions",
  },
  {
    side: "left" as const,
    icon: "home" as const,
    text: "This is exacerbated for those living in long-term care (LTC) homes, and especially so during outbreaks when isolation restrictions further reduce social interaction",
  },
  {
    side: "right" as const,
    icon: "brain" as const,
    text: "Studies show that social isolation and loneliness worsen older people's quality of life. And increase their risk of dementia",
  },
  {
    side: "left" as const,
    icon: "clipboard" as const,
    text: "The staff of LTC homes work hard to counter this, but have many other responsibilities as well",
  },
  {
    side: "right" as const,
    icon: "robot" as const,
    emphasis: true,
  },
];

function PointIcon({ name }: { name: (typeof points)[number]["icon"] }) {
  const common = { fill: "none", stroke: "white", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <circle cx="9" cy="8" r="2.4" {...common} />
        <path d="M4.6 17.2c.4-2.4 2.2-3.7 4.4-3.7s4 1.3 4.4 3.7" {...common} />
        <circle cx="15.4" cy="8.6" r="1.9" {...common} />
        <path d="M14.2 13.6c1.6.2 2.9 1.2 3.4 3.2" {...common} />
      </svg>
    );
  }
  if (name === "home") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path d="M4.5 11.2 12 5l7.5 6.2V19a1 1 0 0 1-1 1h-4.2v-5.2H9.7V20H5.5a1 1 0 0 1-1-1v-7.8Z" {...common} />
      </svg>
    );
  }
  if (name === "brain") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path d="M12 18.5V8" {...common} />
        <path d="M12 8.2c0-2.2-1.5-3.7-3.4-3.7-1.6 0-2.8 1-3.2 2.4-.9.3-1.6 1.2-1.6 2.3 0 .8.4 1.5 1 1.9-.1.4-.2.8-.2 1.2 0 1.6 1.2 2.8 2.8 3.1" {...common} />
        <path d="M12 8.2c0-2.2 1.5-3.7 3.4-3.7 1.6 0 2.8 1 3.2 2.4.9.3 1.6 1.2 1.6 2.3 0 .8-.4 1.5-1 1.9.1.4.2.8.2 1.2 0 1.6-1.2 2.8-2.8 3.1" {...common} />
      </svg>
    );
  }
  if (name === "clipboard") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <rect x="6" y="5.5" width="12" height="14" rx="1.6" {...common} />
        <path d="M9.2 5.5V4.8A1.3 1.3 0 0 1 10.5 3.5h3A1.3 1.3 0 0 1 14.8 4.8v.7" {...common} />
        <path d="M9 11h6M9 14.2h4.2" {...common} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <path d="M12 4.2v2" {...common} />
      <circle cx="12" cy="4" r="0.9" fill="white" stroke="none" />
      <rect x="6.2" y="6.4" width="11.6" height="9.2" rx="3.2" {...common} />
      <circle cx="9.6" cy="10.6" r="0.9" fill="white" stroke="none" />
      <circle cx="14.4" cy="10.6" r="0.9" fill="white" stroke="none" />
      <path d="M9.8 13.2h4.4" {...common} />
      <path d="M9 15.6v2.2M15 15.6v2.2" {...common} />
    </svg>
  );
}

const GLASS_ICON =
  "grid size-14 place-items-center rounded-full border border-white/60 bg-[linear-gradient(145deg,rgba(201,107,144,0.85),rgba(168,50,95,0.7))] shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_8px_24px_rgba(168,50,95,0.25)] ring-[6px] ring-white/70 backdrop-blur-md";

function PointCopy({ item }: { item: (typeof points)[number] }) {
  if ("emphasis" in item && item.emphasis) {
    return (
      <div className="max-w-[280px] text-[14px] font-semibold leading-[1.45] text-[#9a3060]">
        <p>Can an autonomous social robot facilitate social interaction in any meaningful way?</p>
        <ul className="mt-2 space-y-1">
          <li className="flex gap-2">
            <span aria-hidden>•</span>
            <span>Improve quality of life of residents</span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden>•</span>
            <span>Assist staff</span>
          </li>
        </ul>
      </div>
    );
  }
  return (
    <p className="max-w-[280px] text-[14px] leading-[1.5] text-[#6e6e73]">{item.text}</p>
  );
}

export function SocialRobotsResearch() {
  return (
    <section
      aria-label="Research on senior loneliness"
      className="bg-[linear-gradient(180deg,#f4c6d6_0%,#f4c6d6_36%,#fff4f7_52%,#ffffff_68%)]"
    >
      <div
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(180deg, #14040c 0%, #2a0816 26%, #4a1026 55%, #6b1836 82%, #7a2042 100%)",
        }}
      >
        <svg
          viewBox="270 20 485 540"
          className="pointer-events-none absolute -left-16 top-28 h-[360px] w-[324px] text-[#a8325f]/45 sm:-left-10 sm:h-[440px] sm:w-[396px] lg:-left-12 lg:top-32 lg:h-[560px] lg:w-[504px]"
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          shapeRendering="geometricPrecision"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M512 38 552 116 600 98 576 222 640 168 655 210 727 190 700 270 735 288 625 385 636 428 524 410 538 540 486 540 500 410 388 428 399 385 289 288 324 270 297 190 369 210 384 168 448 222 424 98 472 116Z"
          />
        </svg>

        <div className="relative mx-auto grid w-full max-w-[1080px] gap-8 px-8 pb-6 pt-14 sm:px-12 sm:pt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:px-16 lg:pt-20">
          <div>
            <p className="text-[15px] font-medium text-white">Research</p>
            <h2 className="mt-3 bg-[linear-gradient(180deg,#f2c25c_0%,#c97a2c_100%)] bg-clip-text text-[32px] font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-transparent sm:text-[40px] lg:text-[44px]">
              1 in 5 seniors
              <br />
              feel lonely
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.55] text-white/95 lg:pt-1">
            Almost one in five Canadian seniors (19%) aged 65 and older reported experiencing loneliness in 2019 and
            2020. Senior women were more likely to report being lonely than senior men (23% versus 15%), according to a
            recent study.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] space-y-8 px-8 pb-16 pt-12 sm:pt-16">
          {stats.map((stat) => (
            <div key={stat.value} className="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-2 sm:gap-4">
              <div className="flex justify-center">
                <div
                  className={`grid place-items-center rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(196,93,132,0.12))] font-bold leading-none text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md ${stat.text}`}
                  style={{ width: stat.size, height: stat.size }}
                >
                  {stat.value}
                </div>
              </div>
              <p className={`max-w-[220px] leading-snug text-white ${stat.labelClass}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 1440 160" className="-mt-1 block h-[88px] w-full sm:h-[130px]" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0H1440V28Q720 160 0 28Z" fill="#7a2042" />
      </svg>

      <div className="relative z-10 -mt-px px-6 pb-20 pt-10 sm:px-10 sm:pb-28 sm:pt-14">
        <h2 className="text-center text-[40px] font-bold tracking-[-0.03em] sm:text-[48px]">
          <span className="text-[#7a1a42]">Pain </span>
          <span className="bg-[linear-gradient(90deg,#a8325f,#c96b9a)] bg-clip-text text-transparent">Point</span>
        </h2>

        <ol className="relative mx-auto mt-16 hidden max-w-[760px] md:block">
          <span className="absolute bottom-6 left-1/2 top-6 -translate-x-1/2 border-l border-dashed border-[#d9a5b8]" aria-hidden />
          {points.map((item) => (
            <li key={item.icon} className="grid grid-cols-[1fr_72px_1fr] items-center py-5">
              <div className={item.side === "left" ? "flex justify-end pr-2 text-right" : ""}>
                {item.side === "left" ? <PointCopy item={item} /> : null}
              </div>
              <div className={`relative z-10 mx-auto ${GLASS_ICON}`}>
                <PointIcon name={item.icon} />
              </div>
              <div className={item.side === "right" ? "pl-2" : ""}>
                {item.side === "right" ? <PointCopy item={item} /> : null}
              </div>
            </li>
          ))}
        </ol>

        <ol className="relative mx-auto mt-12 max-w-md space-y-8 pl-2 md:hidden">
          <span className="absolute bottom-4 left-[35px] top-4 border-l border-dashed border-[#d9a5b8]" aria-hidden />
          {points.map((item) => (
            <li key={item.icon} className="relative flex items-start gap-4">
              <div className={`relative z-10 shrink-0 ${GLASS_ICON}`}>
                <PointIcon name={item.icon} />
              </div>
              <div className="pt-3">
                <PointCopy item={item} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
