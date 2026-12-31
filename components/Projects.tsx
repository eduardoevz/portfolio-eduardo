"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./Providers";
import { t } from "@/lib/content";
import MediaCarousel from "./MediaCarousel";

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

  return (
    <section id="proyectos" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8">
        <h2 className="font-display text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-tight">{t.projects.title[lang]}</h2>
        <p className="mt-3 max-w-3xl text-muted">{t.projects.lead[lang]}</p>
        <nav aria-label={t.projects.jump[lang]} className="mt-8 flex flex-wrap gap-2">
          {t.projects.items.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-[var(--c)] hover:text-text"
              style={{ ["--c" as string]: p.color }}
            >
              {p.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-7xl flex-col gap-16 px-5 pb-8 sm:px-8">
        {t.projects.items.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            className="scroll-mt-24 grid items-center gap-8 rounded-[2rem] border border-line bg-panel p-4 sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:p-8"
            style={{ ["--c" as string]: p.color }}
          >
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <MediaCarousel title={p.title} video={p.video} shots={p.shots} color={p.color} lang={lang} />
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : undefined}>
              <span
                className="inline-flex rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold"
                style={{ color: p.color }}
              >
                {p.tag[lang]}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{p.title}</h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{p.desc[lang]}</p>
              <p className="mt-5 text-sm text-text/80">{p.stack}</p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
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
                {p.android && (
                  <a href={p.android} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 hover:text-text">
                    {t.projects.android[lang]}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-8 sm:px-8">
        <h3 className="font-display text-xl font-bold">{t.projects.more[lang]}</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {t.projects.extras.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-colors duration-300 hover:border-[var(--c)]"
              style={{ ["--c" as string]: p.color }}
            >
              <div className="relative h-44 overflow-hidden border-b border-line bg-panel2">
                {p.media?.endsWith(".mp4") ? (
                  <LazyVideo src={p.media} label={p.title} />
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
                <h4 className="font-display text-xl font-bold">{p.title}</h4>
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
      </div>
    </section>
  );
}
