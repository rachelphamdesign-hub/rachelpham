"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type VideoHTMLAttributes,
} from "react";

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  /** Distance from viewport (px) to start loading. Default 240px. */
  rootMargin?: string;
  /** Skip lazy loading — load immediately (for above-fold heroes). */
  eager?: boolean;
};

/**
 * Defers assigning `src` until near the viewport so pages don't download
 * every video at once. Keeps poster visible for layout stability.
 */
export const LazyVideo = forwardRef<HTMLVideoElement, LazyVideoProps>(
  function LazyVideo(
    { src, rootMargin = "240px", eager = false, preload, autoPlay, poster, ...rest },
    forwardedRef,
  ) {
    const innerRef = useRef<HTMLVideoElement | null>(null);
    useImperativeHandle(forwardedRef, () => innerRef.current as HTMLVideoElement);

    const [visible, setVisible] = useState(eager);
    const [shouldPlay, setShouldPlay] = useState(Boolean(eager && autoPlay));

    useEffect(() => {
      if (visible && shouldPlay) return;
      const el = innerRef.current;
      if (!el || typeof IntersectionObserver === "undefined") {
        setVisible(true);
        if (autoPlay) setShouldPlay(true);
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            setVisible(true);
            if (autoPlay) setShouldPlay(true);
          } else if (autoPlay) {
            setShouldPlay(false);
            el.pause();
          }
        },
        { rootMargin },
      );
      io.observe(el);
      return () => io.disconnect();
    }, [visible, shouldPlay, rootMargin, autoPlay]);

    useEffect(() => {
      const el = innerRef.current;
      if (!el || !visible || !shouldPlay || !autoPlay) return;
      void el.play().catch(() => {
        /* Autoplay may be blocked */
      });
    }, [visible, shouldPlay, autoPlay, src]);

    return (
      <video
        ref={innerRef}
        {...rest}
        poster={poster}
        src={visible ? src : undefined}
        autoPlay={shouldPlay ? autoPlay : false}
        preload={visible ? preload ?? (autoPlay ? "metadata" : "none") : "none"}
      />
    );
  },
);
