"use client";

import { createContext, useContext, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Lang } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangCtx = createContext<Ctx>({ lang: "es", setLang: () => {} });
export const useLang = () => useContext(LangCtx);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      // Se lee tras montar para que el HTML del servidor y el del cliente coincidan.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === "en" || saved === "es") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!id) return;
      const jump = () => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
        if (lenis) lenis.scrollTo(top, { immediate: true });
        else window.scrollTo(0, top);
      };
      jump();
      window.setTimeout(jump, 180);
      window.setTimeout(jump, 500);
      window.setTimeout(jump, 1000);
    };

    const onHashClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      window.setTimeout(scrollToHash, 0);
    };

    const t1 = window.setTimeout(scrollToHash, 60);
    const t2 = window.setTimeout(scrollToHash, 350);
    window.addEventListener("hashchange", scrollToHash);
    document.addEventListener("click", onHashClick);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("hashchange", scrollToHash);
      document.removeEventListener("click", onHashClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}
