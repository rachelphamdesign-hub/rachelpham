import Image from "next/image";
import { LazyVideo } from "@/components/LazyVideo";

const FULL_BLEED_SIZES = "(min-width: 1024px) calc(100vw - 276px), 100vw";

function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}

function isAnimatedGif(src: string) {
  return /\.gif$/i.test(src);
}

type CommonProps = {
  src: string;
  alt: string;
  className?: string;
  /** Above-the-fold hero — eager load / priority. */
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
  /** Video poster frame. */
  poster?: string;
  quality?: number;
};

/**
 * Full-width case-study media: Next Image (AVIF/WebP + responsive) for stills,
 * LazyVideo for mp4, plain img for animated GIFs (Next Image won't animate).
 */
export function FullBleedMedia({
  src,
  alt,
  className = "pointer-events-none block h-auto w-full max-w-none select-none align-top",
  priority = false,
  sizes = FULL_BLEED_SIZES,
  width = 2400,
  height = 1600,
  poster,
  quality = 90,
}: CommonProps) {
  if (isVideo(src)) {
    return (
      <LazyVideo
        src={src}
        poster={poster}
        eager={priority}
        rootMargin="280px"
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "metadata" : "none"}
        aria-label={alt}
      />
    );
  }

  if (isAnimatedGif(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- animated GIFs must stay as img
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
        draggable={false}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      quality={quality}
      priority={priority}
      decoding="async"
      className={className}
      draggable={false}
    />
  );
}

/** Contain-fit media (heroes that shouldn't crop). */
export function ContainMedia({
  src,
  alt,
  className = "block h-auto w-full object-contain object-center",
  priority = false,
  sizes = FULL_BLEED_SIZES,
  width = 1920,
  height = 1080,
  quality = 90,
}: CommonProps) {
  return (
    <FullBleedMedia
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      sizes={sizes}
      width={width}
      height={height}
      quality={quality}
    />
  );
}
