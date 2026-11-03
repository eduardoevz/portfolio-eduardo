"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./Providers";
import { t } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

function LazyVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={load ? src : undefined}
      className="size-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}

export default function Projects() {
  const { lang } = useLang();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    // Horizontal scroll only on desktop with motion allowed
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth + 64;
      gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="proyectos" ref={section} className="scroll-mt-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8 lg:pt-10">
        <h2 className="font-display text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-tight">{t.projects.title[lang]}</h2>
        <p className="mt-3 text-muted">{t.projects.lead[lang]}</p>
      </div>

      <div
        ref={track}
        className="mt-10 flex flex-col gap-5 px-5 pb-24 sm:px-8 lg:mt-8 lg:w-max lg:flex-row lg:gap-6 lg:pb-0 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8"
      >
        {t.projects.items.map((p) => (
          <article
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-colors duration-300 hover:border-[var(--c)] lg:h-[28rem] lg:w-[26rem] lg:shrink-0"
            style={{ ["--c" as string]: p.color }}
          >
            <div className="relative h-44 overflow-hidden border-b border-line bg-panel2">
              {p.media?.endsWith(".mp4") ? (
                <LazyVideo src={p.media} label={p.title} />
              ) : p.media ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.media} alt={p.title} className="size-full object-cover object-top" loading="lazy" decoding="async" fetchPriority="low" />
              ) : p.id === "telegram" ? (
                <svg viewBox="0 0 200 100" className="size-full p-6" aria-hidden>
                  {[78, 54, 92, 33].map((w, i) => (
                    <g key={i}>
                      <rect x="10" y={14 + i * 22} width="180" height="10" rx="5" fill="#232b4a" />
                      <rect x="10" y={14 + i * 22} width={(w / 100) * 180} height="10" rx="5" fill={p.color} opacity={0.5 + i * 0.12} />
                    </g>
                  ))}
                </svg>
              ) : (
                <div
                  className="size-full"
                  style={{
                    background: `radial-gradient(circle at 25% 30%, ${p.color}55, transparent 55%), radial-gradient(circle at 80% 80%, #7c5cff44, transparent 50%)`,
                  }}
                  aria-hidden
                />
              )}
              <span
                className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold backdrop-blur"
                style={{ color: p.color }}
              >
                {p.tag[lang]}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-3 text-[0.95rem] text-muted">{p.desc[lang]}</p>
              <p className="mt-auto pt-5 text-sm text-text/80">{p.stack}</p>
              <div className="mt-4 flex gap-4 text-sm font-semibold">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: p.color }}>
                    {t.projects.open[lang]}
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 hover:text-text">
                    {t.projects.code[lang]}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
