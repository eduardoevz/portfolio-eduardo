"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLang } from "./Providers";
import { t, whatsappLink } from "@/lib/content";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export default function Hero() {
  const { lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // La escena 3D deja de dibujar cuando la portada sale de pantalla
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".h-line", { yPercent: 110, duration: 1.1, stagger: 0.14, delay: 0.15 })
        .from(".h-fade", { opacity: 0, y: 18, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from(".h-canvas", { opacity: 0, scale: 0.85, duration: 1.6 }, 0.1);
      const move = (e: PointerEvent) => {
        gsap.to(glow.current, { x: e.clientX, y: e.clientY, duration: 0.7, ease: "power3.out" });
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="inicio" ref={root} className="relative isolate flex min-h-svh items-end overflow-hidden pb-14 pt-24 lg:items-center lg:pb-0">
      <div ref={glow} className="cursor-glow" aria-hidden />
      <div className="h-canvas absolute inset-0 -z-10 lg:left-[32%]">
        <Hero3D active={inView} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 via-45% to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:via-40% lg:to-transparent" aria-hidden />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h1 className="max-w-[44rem] font-display text-[clamp(2.2rem,6vw,4.9rem)] font-bold leading-[1.04]">
          <span className="block overflow-hidden pb-1">
            <span className="h-line block">{t.hero.title1[lang]}</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="h-line block text-transparent [-webkit-text-stroke:1.5px_var(--cyan)]">
              {t.hero.title2[lang]}
            </span>
          </span>
        </h1>
        <p className="h-fade mt-7 max-w-xl text-lg text-muted">{t.hero.sub[lang]}</p>
        <div className="h-fade mt-9 flex flex-wrap gap-3">
          <a
            href={whatsappLink(t.hero.wa[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex min-h-12 items-center rounded-full px-7"
          >
            {t.hero.primary[lang]}
          </a>
          <a href="#proyectos" className="btn-ghost inline-flex min-h-12 items-center rounded-full px-7">
            {t.hero.secondary[lang]}
          </a>
        </div>
        <p className="h-fade mt-10 hidden text-sm text-muted/80 lg:block">{t.hero.hint[lang]}</p>
      </div>
    </section>
  );
}
