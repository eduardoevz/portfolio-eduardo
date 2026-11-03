"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./Providers";
import { t } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function Proof() {
  const { lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="trayectoria" ref={root} className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,320px)_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-[2rem] border border-line">
          <Image
            src="/media/eduardo.webp"
            alt="Eduardo Velásquez"
            fill
            sizes="(min-width:1024px) 320px, 80vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden />
        </div>
        <div>
          <h2 className="font-display text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-tight">{t.proof.title[lang]}</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {t.proof.stats.map((s) => (
              <div key={s.label.es} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm leading-snug text-muted">{s.label[lang]}</dt>
                <dd className="font-display text-4xl font-bold text-cyan">
                  <span data-count={s.n}>{s.n}</span>
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 space-y-3 border-t border-line pt-8">
            {t.proof.list[lang].map((x) => (
              <li key={x} className="flex gap-3 text-muted">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
