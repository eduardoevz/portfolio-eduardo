"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./Providers";
import { t, whatsappLink } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const MorphScene = dynamic(() => import("./MorphScene"), { ssr: false });

const COLORS = ["#7C5CFF", "#3DE3FF", "#FFB547", "#FF6BD6", "#8C7BFF", "#7C5CFF"];

export default function Morph() {
  const { lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(false);
  const [near, setNear] = useState(false);

  // El lienzo 3D (1.400 puntos) no compite con la carga inicial: se crea a los 3,5 s
  // o en cuanto la sección entra en pantalla, lo que ocurra primero.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const timer = setTimeout(() => setNear(true), 3500);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 4.2}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onToggle: (self) => setActive(self.isActive),
        onRefresh: (self) => setActive(self.isActive),
        onUpdate: (self) => {
          const p = self.progress * 5;
          progress.current = p;
          setStage(Math.min(5, Math.round(p)));
        },
      });
      // Pre-calienta el lienzo un poco antes de llegar
      const pre = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => setActive(self.isActive || st.isActive),
      });
      return () => {
        st.kill();
        pre.kill();
      };
    });
    return () => mm.revert();
  }, []);

  const items = t.services.items;
  const label = (i: number) =>
    i === 0
      ? { title: t.morph.intro[lang], sub: t.morph.introSub[lang] }
      : i === 5
        ? { title: t.morph.end[lang], sub: "" }
        : { title: items[i - 1].name[lang], sub: items[i - 1].short[lang] };

  return (
    <section
      ref={root}
      aria-label={t.morph.label[lang]}
      className="morph relative isolate h-svh overflow-hidden border-y border-line"
    >
      <div className="absolute inset-0 -z-10">
        {near && <MorphScene progress={progress} active={active} />}
      </div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 via-40% to-transparent lg:bg-gradient-to-r lg:via-ink/50 lg:via-45%"
        aria-hidden
      />

      <div className="mx-auto flex h-full w-full max-w-7xl items-end px-5 pb-20 sm:px-8 lg:items-center lg:pb-0">
        <div className="relative h-56 w-full max-w-xl lg:h-72">
          {Array.from({ length: 6 }, (_, i) => {
            const l = label(i);
            const on = stage === i;
            return (
              <div
                key={i}
                aria-hidden={!on}
                className="absolute inset-x-0 bottom-0 transition-all duration-500 ease-out lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
                style={{ opacity: on ? 1 : 0, transform: on ? undefined : "translateY(14px)", pointerEvents: on ? "auto" : "none" }}
              >
                <h2
                  className="font-display text-[clamp(1.7rem,4.4vw,3.2rem)] font-bold leading-[1.08]"
                  style={{ color: i === 0 || i === 5 ? "var(--text)" : COLORS[i] }}
                >
                  {l.title}
                </h2>
                {l.sub && <p className="mt-4 max-w-md text-lg text-muted">{l.sub}</p>}
                {i === 5 && (
                  <a
                    href={whatsappLink(t.hero.wa[lang])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-7 inline-flex min-h-12 items-center rounded-full px-7"
                    tabIndex={on ? 0 : -1}
                  >
                    {t.morph.endCta[lang]}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden>
        {COLORS.slice(0, 6).map((c, i) => (
          <span
            key={i}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: stage === i ? 28 : 8, background: stage === i ? c : "var(--line)" }}
          />
        ))}
      </div>
    </section>
  );
}
