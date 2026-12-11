import Image from "next/image";
import type { ReactNode } from "react";

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  className: "size-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const bots: { label: string; icon: ReactNode }[] = [
  {
    label: "Tour Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3 6.5 8.5 4l6 2.5L21 4v8" />
        <path d="M3 6.5V20l5.5-2.5 4 1.6" />
        <path d="M8.5 4v13.5" />
        <path d="M17.5 21s-3.5-3.2-3.5-6a3.5 3.5 0 0 1 7 0c0 2.8-3.5 6-3.5 6Z" fill="currentColor" stroke="none" />
        <circle cx="17.5" cy="15" r="1.2" fill="#fff" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Translate Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="3" width="11" height="11" rx="2" fill="currentColor" stroke="none" />
        <path d="M6 7h5M8.5 6v1.5c0 2-1.2 3.6-3 4.2M7.6 9.6c.8 1 1.9 1.7 3.2 2" stroke="#fff" />
        <rect x="10" y="10" width="11" height="11" rx="2" fill="#f3c7d6" stroke="none" />
        <path d="m13 18.5 2.5-6 2.5 6M13.9 16.5h3.2" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Finder Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="13" cy="10" r="6" />
        <path d="m17.5 14.5 4 4" />
        <path d="M5 15.5v4M3 17.5h4" />
        <path d="M11 10h4M13 8v4" />
      </svg>
    ),
  },
  {
    label: "Schedule Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 9.5h17" />
        <path d="M8 3v4M16 3v4" />
        <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" strokeWidth="2.6" />
      </svg>
    ),
  },
  {
    label: "Greeter Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none" />
        <path d="M12 8v6M12 14l-2.5 7M12 14l2.5 7M12 9.5 7.5 7 6 3M12 9.5l4.5 1.5" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    label: "Delivery Message Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3 4h2l2.2 11h9" />
        <circle cx="8" cy="19" r="1.5" />
        <circle cx="15" cy="19" r="1.5" />
        <rect x="9" y="8" width="6" height="5" rx="1" fill="#f3c7d6" stroke="none" />
        <path d="M14 3.5h6.5a1 1 0 0 1 1 1v4.5a1 1 0 0 1-1 1H17l-2 1.8V10h-1a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Conversation Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3.5 4.5h10a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H8l-3.5 3v-3h-1A1.5 1.5 0 0 1 2 12V6a1.5 1.5 0 0 1 1.5-1.5Z" fill="currentColor" stroke="none" />
        <path d="M10 10h10.5A1.5 1.5 0 0 1 22 11.5v6a1.5 1.5 0 0 1-1.5 1.5h-1v3l-3.5-3h-6A1.5 1.5 0 0 1 8.5 17.5v-6A1.5 1.5 0 0 1 10 10Z" fill="#f3c7d6" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Entertainment Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M7 6.5h10a5 5 0 0 1 4.8 6.4l-1.2 4.2a2.6 2.6 0 0 1-4.5 1L14 15.5h-4l-2.1 2.6a2.6 2.6 0 0 1-4.5-1l-1.2-4.2A5 5 0 0 1 7 6.5Z" fill="currentColor" stroke="none" />
        <path d="M7.5 10v3.5M5.75 11.75h3.5" stroke="#fff" />
        <circle cx="16" cy="10.5" r="0.9" fill="#fff" stroke="none" />
        <circle cx="17.8" cy="12.6" r="0.9" fill="#fff" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Photo Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="5.5" y="4" width="15.5" height="12.5" rx="2" />
        <path d="M3 8v10.5A2.5 2.5 0 0 0 5.5 21H17" />
        <path d="m7 15 4-4 3 3 2-2 4 4" />
        <circle cx="16.5" cy="8" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Meeting Bot",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="5" y="3" width="14" height="9" rx="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="6.5" r="1.4" fill="#fff" stroke="none" />
        <path d="M9.8 10.2c.4-1 1.2-1.5 2.2-1.5s1.8.5 2.2 1.5" stroke="#fff" strokeWidth="1.4" />
        <circle cx="7" cy="15.5" r="1.7" fill="currentColor" stroke="none" />
        <circle cx="17" cy="15.5" r="1.7" fill="currentColor" stroke="none" />
        <path d="M3.8 21c.5-1.6 1.7-2.5 3.2-2.5s2.7.9 3.2 2.5M13.8 21c.5-1.6 1.7-2.5 3.2-2.5s2.7.9 3.2 2.5" />
      </svg>
    ),
  },
];

function Photo({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 1280px) 190px, 45vw"
      className="h-auto w-full rounded-[18px] object-cover shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
    />
  );
}

function Orbit() {
  const radius = 41;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-[9%] rounded-full border border-dashed border-[#bdb3b8]" aria-hidden />
      <div className="absolute inset-[23%] rounded-full bg-[#f6dfe7]" aria-hidden />
      <div className="absolute inset-[33%] grid place-items-center rounded-full bg-white text-center">
        <p className="text-[22px] font-bold leading-[1.15] text-[#7a1238] sm:text-[30px]">
          Social
          <br />
          Robots
        </p>
      </div>

      <ul>
        {bots.map((bot, index) => {
          const angle = (-90 + (360 / bots.length) * index) * (Math.PI / 180);
          const left = 50 + radius * Math.cos(angle);
          const top = 50 + radius * Math.sin(angle);
          return (
            <li
              key={bot.label}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span className="absolute bottom-[calc(100%+6px)] whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#1d1d1f] shadow-[0_4px_14px_rgba(0,0,0,0.1)] sm:px-4 sm:py-2 sm:text-[13px]">
                {bot.label}
              </span>
              <span className="grid size-11 place-items-center rounded-full border border-[#ececec] bg-white text-[#7a1238] shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:size-14">
                {bot.icon}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SocialRobotsCoreValue() {
  return (
    <section aria-label="TEMI core value" className="bg-white px-6 py-20 sm:px-10 lg:py-28">
      <h2 className="text-center text-[36px] font-bold tracking-[-0.02em] sm:text-[46px]">
        <span className="bg-[linear-gradient(90deg,#6e0f35_0%,#8c2552_55%,#b565a3_100%)] bg-clip-text text-transparent">
          Temi core value
        </span>
      </h2>

      <div className="mx-auto mt-16 grid w-full max-w-[1120px] items-center gap-12 lg:mt-20 xl:grid-cols-[190px_minmax(0,1fr)_190px] xl:gap-6">
        <div className="hidden flex-col items-center gap-16 xl:flex">
          <Photo src="/media/social-robots/resident-chair.png" alt="Resident sitting with TEMI" width={404} height={234} />
          <Image
            src="/media/social-robots/logo-sjlc.png"
            alt="St. Joseph's Lifecare Centre Brantford"
            width={248}
            height={116}
            className="h-auto w-[130px]"
          />
          <Photo src="/media/social-robots/temi-face.png" alt="TEMI showing its friendly face screen" width={336} height={194} />
        </div>

        <div className="hidden pt-8 sm:block">
          <Orbit />
        </div>

        <div className="sm:hidden">
          <p className="text-center text-[26px] font-bold text-[#7a1238]">Social Robots</p>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {bots.map((bot) => (
              <li
                key={bot.label}
                className="flex items-center gap-3 rounded-2xl border border-[#ececec] bg-white px-3 py-2.5 text-[13px] font-medium text-[#1d1d1f] shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f6dfe7] text-[#7a1238]">
                  {bot.icon}
                </span>
                {bot.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden flex-col items-center gap-16 xl:flex">
          <Photo src="/media/social-robots/designer.png" alt="Rachel presenting the TEMI interface" width={328} height={192} />
          <Image
            src="/media/social-robots/logo-mohawk.png"
            alt="Mohawk College IDEAWORKS"
            width={304}
            height={88}
            className="h-auto w-[150px]"
          />
          <Photo src="/media/social-robots/resident-room.png" alt="Resident talking with TEMI" width={426} height={250} />
        </div>

        <div className="grid grid-cols-2 items-center gap-5 xl:hidden">
          <Photo src="/media/social-robots/resident-chair.png" alt="Resident sitting with TEMI" width={404} height={234} />
          <Photo src="/media/social-robots/designer.png" alt="Rachel presenting the TEMI interface" width={328} height={192} />
          <Photo src="/media/social-robots/temi-face.png" alt="TEMI showing its friendly face screen" width={336} height={194} />
          <Photo src="/media/social-robots/resident-room.png" alt="Resident talking with TEMI" width={426} height={250} />
          <Image
            src="/media/social-robots/logo-sjlc.png"
            alt="St. Joseph's Lifecare Centre Brantford"
            width={248}
            height={116}
            className="mx-auto h-auto w-[120px]"
          />
          <Image
            src="/media/social-robots/logo-mohawk.png"
            alt="Mohawk College IDEAWORKS"
            width={304}
            height={88}
            className="mx-auto h-auto w-[140px]"
          />
        </div>
      </div>
    </section>
  );
}
