"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./Providers";
import { t } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const { lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".proc-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: { trigger: ".proc-list", start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
      gsap.utils.toArray<HTMLElement>(".proc-step").forEach((el) => {
        gsap.from(el, {
          opacity: 0.25,
          y: 24,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="proceso" ref={root} className="mx-auto max-w-4xl scroll-mt-20 px-5 py-28 sm:px-8">
      <h2 className="font-display text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-tight">{t.process.title[lang]}</h2>
      <ol className="proc-list relative mt-14 space-y-12 pl-12">
        <span className="absolute bottom-2 left-[1.1rem] top-2 w-px bg-line" aria-hidden />
        <span className="proc-line absolute bottom-2 left-[1.1rem] top-2 w-px bg-cyan" aria-hidden />
        {t.process.steps.map((s, i) => (
          <li key={s.name.es} className="proc-step relative">
            <span className="absolute -left-12 top-0 grid size-9 place-items-center rounded-full border border-cyan bg-ink font-display text-sm text-cyan">
              {i + 1}
            </span>
            <h3 className="font-display text-xl font-bold">{s.name[lang]}</h3>
            <p className="mt-2 max-w-lg text-muted">{s.desc[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
