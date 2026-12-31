"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Lang } from "@/lib/content";
import { t } from "@/lib/content";

export type CarouselShot = {
  src: string;
  alt: Record<Lang, string>;
};

export type CarouselVideo = {
  src: string;
  poster: string;
  label: Record<Lang, string>;
};

type Props = {
  title: string;
  video: CarouselVideo;
  shots: CarouselShot[];
  color: string;
  lang: Lang;
};

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target instanceof HTMLVideoElement) return true;
  if (target.closest("video")) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export default function MediaCarousel({ title, video, shots, color, lang }: Props) {
  const copy = t.projects.carousel;
  const total = 1 + shots.length;
  const labelId = useId();
  const liveId = useId();
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const swiping = useRef(false);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const go = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setVideoReady(true);
        else videoRef.current?.pause();
      },
      { rootMargin: "240px 0px", threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (index !== 0) videoRef.current?.pause();
  }, [index]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isTypingTarget(e.target)) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(total - 1);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (isTypingTarget(e.target)) return;
    startX.current = e.clientX;
    startY.current = e.clientY;
    swiping.current = false;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current == null || startY.current == null) return;
    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) swiping.current = true;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current == null || startY.current == null) return;
    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;
    startX.current = null;
    startY.current = null;
    if (!swiping.current) return;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) go(index + 1);
    else go(index - 1);
  };

  const slideLabel = (i: number) => {
    if (i === 0) return `${copy.video[lang]}: ${video.label[lang]}`;
    return `${copy.shot[lang]} ${i}: ${shots[i - 1].alt[lang]}`;
  };

  return (
    <div
      ref={root}
      className="media-carousel"
      role="region"
      aria-roledescription={copy.role[lang]}
      aria-labelledby={labelId}
      aria-describedby={liveId}
      tabIndex={0}
      onKeyDown={onKeyDown}
      style={{ ["--c" as string]: color }}
    >
      <p id={labelId} className="sr-only">
        {title}
      </p>
      <p className="sr-only">{copy.hint[lang]}</p>

      <div
        className="media-carousel-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null;
          startY.current = null;
        }}
      >
        <div
          className="media-carousel-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: reduceMotion ? "none" : "transform 0.35s ease",
          }}
        >
          <div
            className="media-carousel-slide"
            role="group"
            aria-roledescription={lang === "es" ? "diapositiva" : "slide"}
            aria-label={`1 ${copy.of[lang]} ${total}`}
            aria-hidden={index !== 0}
          >
            <video
              ref={videoRef}
              className="media-carousel-video"
              src={videoReady ? video.src : undefined}
              poster={video.poster}
              muted
              playsInline
              controls
              preload={videoReady ? "metadata" : "none"}
              width={1280}
              height={720}
              aria-label={video.label[lang]}
              tabIndex={index === 0 ? 0 : -1}
            >
              {video.label[lang]}
            </video>
          </div>

          {shots.map((shot, i) => {
            const slideIndex = i + 1;
            const near = Math.abs(slideIndex - index) <= 1 || inView;
            return (
              <div
                key={shot.src}
                className="media-carousel-slide"
                role="group"
                aria-roledescription={lang === "es" ? "diapositiva" : "slide"}
                aria-label={`${slideIndex + 1} ${copy.of[lang]} ${total}`}
                aria-hidden={index !== slideIndex}
              >
                {near ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={shot.src}
                    alt={shot.alt[lang]}
                    className="media-carousel-image"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : (
                  <span className="sr-only">{shot.alt[lang]}</span>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="media-carousel-nav media-carousel-prev"
          onClick={() => go(index - 1)}
          aria-label={copy.prev[lang]}
        >
          <span aria-hidden>‹</span>
        </button>
        <button
          type="button"
          className="media-carousel-nav media-carousel-next"
          onClick={() => go(index + 1)}
          aria-label={copy.next[lang]}
        >
          <span aria-hidden>›</span>
        </button>
      </div>

      <div className="media-carousel-footer">
        <div className="media-carousel-dots" role="tablist" aria-label={copy.dots[lang]}>
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`${copy.slide[lang]} ${i + 1} ${copy.of[lang]} ${total}`}
              className="media-carousel-dot"
              onClick={() => go(i)}
            />
          ))}
        </div>
        <p className="media-carousel-status" aria-hidden>
          {index + 1} / {total}
        </p>
        <p id={liveId} className="sr-only" aria-live="polite">
          {copy.slide[lang]} {index + 1} {copy.of[lang]} {total}. {slideLabel(index)}
        </p>
      </div>
    </div>
  );
}
