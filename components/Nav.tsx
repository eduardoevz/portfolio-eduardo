"use client";

import { useEffect, useState } from "react";
import { useLang } from "./Providers";
import { t, whatsappLink } from "@/lib/content";
import { ServicesIcon, ProjectsIcon, AwardIcon, ProcessIcon, ChatIcon, MenuIcon, CloseIcon, WhatsappIcon } from "./Icons";

const links = [
  { k: "services", href: "#servicios", Icon: ServicesIcon },
  { k: "projects", href: "#proyectos", Icon: ProjectsIcon },
  { k: "proof", href: "#trayectoria", Icon: AwardIcon },
  { k: "process", href: "#proceso", Icon: ProcessIcon },
  { k: "contact", href: "#contacto", Icon: ChatIcon },
] as const;

export default function Nav() {
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", esc);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="#inicio" className="font-display text-lg font-bold" aria-label="EV. Eduardo Velásquez, inicio">
          EV<span className="text-cyan">.</span>
        </a>

        <ul className="hidden items-center gap-1 text-sm text-muted lg:flex">
          {links.map(({ k, href, Icon }) => (
            <li key={k}>
              <a href={href} className="group inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 transition-colors hover:bg-panel hover:text-text">
                <Icon className="size-4 opacity-70 transition-colors group-hover:text-cyan group-hover:opacity-100" />
                {t.nav[k][lang]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div role="group" aria-label="Idioma / Language" className="flex rounded-full border border-line p-0.5 text-xs">
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 font-semibold uppercase transition-colors ${
                  lang === l ? "bg-text text-ink" : "text-muted hover:text-text"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href={whatsappLink(t.hero.wa[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden min-h-10 items-center gap-2 rounded-full px-5 text-sm sm:inline-flex"
          >
            <WhatsappIcon className="size-4" />
            {t.nav.cta[lang]}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.navAriaClose[lang] : t.navAria[lang]}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-text transition-colors hover:border-cyan lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-line px-5 pb-6 pt-3 sm:px-8 lg:hidden">
          <ul className="mx-auto max-w-7xl">
            {links.map(({ k, href, Icon }) => (
              <li key={k}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center gap-4 rounded-xl px-2 text-lg transition-colors hover:text-cyan"
                >
                  <Icon className="size-5 text-cyan" />
                  {t.nav[k][lang]}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(t.hero.wa[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mx-auto mt-4 flex min-h-12 max-w-7xl items-center justify-center gap-2.5 rounded-full px-6"
          >
            <WhatsappIcon />
            {t.nav.cta[lang]}
          </a>
        </div>
      )}
    </header>
  );
}
