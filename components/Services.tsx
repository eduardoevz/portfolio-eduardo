"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./Providers";
import { t } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

function Illustration({ id, color }: { id: string; color: string }) {
  const common = { fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round" as const };
  if (id === "apps")
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-30" aria-hidden>
        <rect x="6" y="8" width="70" height="46" rx="5" {...common} />
        <path d="M6 20h70" {...common} />
        <rect x="84" y="22" width="28" height="52" rx="6" {...common} />
        <path d="M16 34h30M16 44h48" {...common} opacity=".6" />
      </svg>
    );
  if (id === "marketing")
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-30" aria-hidden>
        {[16, 40, 28, 56, 70].map((h, i) => (
          <rect key={i} className="bar" x={10 + i * 22} y={74 - h} width="14" height={h} rx="3" fill={color} opacity={0.35 + i * 0.13} />
        ))}
      </svg>
    );
  if (id === "video")
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-30" aria-hidden>
        <rect x="6" y="8" width="108" height="44" rx="6" {...common} />
        <path d="M52 22l18 8-18 8z" fill={color} />
        <path d="M6 66h108" stroke="#232b4a" strokeWidth="6" strokeLinecap="round" />
        <path className="playhead" d="M40 60v14" {...common} />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 80" className="h-20 w-30" aria-hidden>
      <circle cx="18" cy="40" r="9" {...common} />
      <circle cx="60" cy="18" r="9" {...common} />
      <circle cx="60" cy="62" r="9" {...common} />
      <circle cx="102" cy="40" r="9" {...common} />
      <path d="M27 36l24-14M27 44l24 14M69 22l24 14M69 58l24-14" {...common} opacity=".6" />
    </svg>
  );
}

export default function Services() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".svc-head > *", {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".svc-head", start: "top 80%" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="servicios" ref={root} className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8">
      <div className="svc-head max-w-3xl">
        <h2 className="font-display text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-tight">{t.services.title[lang]}</h2>
        <p className="mt-4 text-muted">{t.services.lead[lang]}</p>
      </div>

      <div className="mt-12 flex flex-col gap-3 lg:h-[32rem] lg:flex-row">
        {t.services.items.map((s, i) => {
          const open = active === i;
          return (
            <article
              key={s.id}
              onMouseEnter={() => setActive(i)}
              className="relative flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-panel transition-[flex-grow,border-color] duration-500 ease-out lg:flex-[1_1_0]"
              style={{
                borderColor: open ? s.color : "var(--line)",
                flexGrow: open ? 2.2 : 1,
              }}
            >
              <button
                onClick={() => setActive(i)}
                aria-expanded={open}
                aria-controls={`svc-${s.id}`}
                className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left"
              >
                <span>
                  <span className="block font-display text-[0.95rem] font-bold leading-snug sm:text-base" style={{ color: open ? s.color : undefined }}>
                    {s.name[lang]}
                  </span>
                  <span className="mt-2 block text-sm text-muted">{s.short[lang]}</span>
                </span>
                <span
                  aria-hidden
                  className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform duration-300"
                  style={{ transform: open ? "rotate(45deg)" : "none", color: s.color }}
                >
                  +
                </span>
              </button>

              <div
                id={`svc-${s.id}`}
                className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-7">
                    <ul className="space-y-2.5 text-[0.95rem]">
                      {s.points[lang].map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm text-muted">{s.proof[lang]}</p>
                  </div>
                </div>
              </div>
              <div
                className={`mt-auto px-6 pb-6 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-50 max-lg:hidden"}`}
                aria-hidden
              >
                <Illustration id={s.id} color={s.color} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
