import Image from "next/image";
import { LazyVideo } from "@/components/LazyVideo";

export type MediaStackItem = {
  src: string;
  alt: string;
  /** Items sharing the same row id render side-by-side. */
  row?: string;
};

type MediaStackSectionProps = {
  heading?: string;
  subheading?: string;
  items: MediaStackItem[];
  headingLink?: { label: string; href: string };
  /** Edge-to-edge images (viewport width), no card frame — used on Applied Research 101 @ CiCan. */
  fullBleed?: boolean;
};

const headingBaseClass =
  "mb-4 text-[30px] font-semibold leading-tight tracking-[-0.025em] sm:text-[34px] lg:text-[36px]";

function isVideoSrc(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}

function chunkByRow(items: MediaStackItem[]): MediaStackItem[][] {
  const chunks: MediaStackItem[][] = [];
  for (const item of items) {
    const prev = chunks[chunks.length - 1];
    if (item.row && prev?.[0]?.row === item.row) {
      prev.push(item);
    } else {
      chunks.push([item]);
    }
  }
  return chunks;
}

function MediaStackMedia({
  item,
  className,
  sizes,
  useNextImage,
}: {
  item: MediaStackItem;
  className: string;
  sizes?: string;
  useNextImage?: boolean;
}) {
  if (isVideoSrc(item.src)) {
    return (
      <LazyVideo
        src={item.src}
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        rootMargin="320px"
        aria-label={item.alt}
      />
    );
  }

  if (useNextImage || !/\.gif$/i.test(item.src)) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        width={1600}
        height={1200}
        className={className}
        sizes={sizes ?? "(min-width: 1024px) calc(100vw - 276px), 100vw"}
        quality={90}
      />
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element -- animated GIFs */
    <img
      src={item.src}
      alt={item.alt}
      className={className}
      loading={item.src.endsWith("video.gif") ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function MediaStackHeading({
  heading,
  headingLink,
}: {
  heading: string;
  headingLink?: { label: string; href: string };
}) {
  const style = { color: "var(--text-primary)" } as const;
  const linkClass =
    "text-[var(--text-primary)] underline decoration-[var(--border-subtle)] underline-offset-[3px] transition-opacity hover:opacity-80";

  if (!headingLink || !heading.includes(headingLink.label)) {
    return (
      <h2 className={headingBaseClass} style={style}>
        {heading}
      </h2>
    );
  }

  const [before, ...afterParts] = heading.split(headingLink.label);
  const after = afterParts.join(headingLink.label);

  return (
    <h2 className={headingBaseClass} style={style}>
      {before}
      <a href={headingLink.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {headingLink.label}
      </a>
      {after}
    </h2>
  );
}

/** Vertical stack of case study images; optional full-bleed layout without boxed containers. */
export function MediaStackSection({ heading, subheading, items, headingLink, fullBleed }: MediaStackSectionProps) {
  const chunks = chunkByRow(items);

  if (fullBleed) {
    return (
      <div className="flex w-full flex-col">
        {(heading || subheading) && (
          <div className="mx-auto w-full max-w-[920px] px-6 pb-10 pt-2 text-center sm:pb-12 sm:pt-4">
            {heading ? <MediaStackHeading heading={heading} headingLink={headingLink} /> : null}
            {subheading ? (
              <div className="flex w-full justify-center overflow-x-auto [-webkit-overflow-scrolling:touch]">
                <p className="whitespace-nowrap text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px] lg:text-[18px] lg:leading-[1.65]">
                  {subheading}
                </p>
              </div>
            ) : null}
          </div>
        )}

        <div className="flex w-full flex-col gap-0 leading-[0]">
          {chunks.map((chunk) =>
            chunk.length > 1 ? (
              <div
                key={chunk.map((item) => item.src).join("|")}
                className="grid w-full grid-cols-1 leading-[0] md:grid-cols-2"
              >
                {chunk.map((item) => (
                  <div key={item.src} className="relative aspect-[4/3] w-full overflow-hidden leading-[0]">
                    <MediaStackMedia
                      item={item}
                      className="absolute inset-0 block h-full w-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div key={chunk[0].src} className="relative w-full overflow-hidden leading-[0]">
                <MediaStackMedia
                  item={chunk[0]}
                  className="block h-auto w-full min-w-full max-w-none object-cover object-center align-top"
                />
              </div>
            ),
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[920px] flex-col items-center text-center">
      {heading ? <MediaStackHeading heading={heading} headingLink={headingLink} /> : null}
      {subheading ? (
        <p className="mb-12 max-w-[640px] text-[16px] leading-relaxed text-[var(--text-secondary)] sm:mb-14 sm:text-[18px] sm:leading-[1.65]">
          {subheading}
        </p>
      ) : null}

      <div className="flex w-full flex-col items-center gap-10 sm:gap-12 lg:gap-14">
        {chunks.map((chunk) =>
          chunk.length > 1 ? (
            <div
              key={chunk.map((item) => item.src).join("|")}
              className="grid w-full grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
            >
              {chunk.map((item) => (
                <div
                  key={item.src}
                  className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-sm sm:rounded-[28px]"
                >
                  <MediaStackMedia
                    item={item}
                    useNextImage={!isVideoSrc(item.src)}
                    className="mx-auto block h-auto w-full max-w-full object-contain object-center"
                    sizes="(min-width: 1024px) 450px, 100vw"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              key={chunk[0].src}
              className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-sm sm:rounded-[28px]"
            >
              <MediaStackMedia
                item={chunk[0]}
                useNextImage={!isVideoSrc(chunk[0].src)}
                className="mx-auto block h-auto w-full max-w-full object-contain object-center"
                sizes="(min-width: 1024px) 920px, 100vw"
              />
            </div>
          ),
        )}
      </div>
    </div>
  );
}
