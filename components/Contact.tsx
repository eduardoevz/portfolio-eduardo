"use client";

import { useState } from "react";
import { useLang } from "./Providers";
import { t, whatsappLink, EMAIL, LINKEDIN, GITHUB, BOOKING_URL } from "@/lib/content";
import { LinkedinIcon, GithubIcon, MailIcon, WhatsappIcon, CopyIcon, CheckIcon } from "./Icons";

const field =
  "mt-2 w-full rounded-xl border border-line bg-panel px-4 py-3 text-text placeholder:text-muted/60 focus:border-cyan focus:outline-none";

const social =
  "group inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-4 pr-5 text-sm text-text transition-colors hover:border-[var(--c)] hover:bg-[color-mix(in_srgb,var(--c)_10%,transparent)]";

export default function Contact() {
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [what, setWhat] = useState(0);
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const subject = t.contact.subject[lang];
  const body = `${t.contact.name[lang]}: ${name}\n${t.contact.email[lang]}: ${email}\n${t.contact.what[lang]} ${t.contact.options[lang][what]}\n\n${msg}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Se abre dentro del clic del usuario para que el navegador no lo bloquee como ventana emergente
    window.open(gmail, "_blank", "noopener,noreferrer");
    setReady(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const bookHref = BOOKING_URL || whatsappLink(t.contact.bookMsg[lang]);

  return (
    <section id="contacto" className="relative scroll-mt-20 overflow-hidden border-t border-line">
      <div className="absolute -bottom-40 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-violet/20 blur-3xl" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05]">{t.contact.title[lang]}</h2>
          <p className="mt-6 max-w-md text-lg text-muted">{t.contact.sub[lang]}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={whatsappLink(t.hero.wa[lang])}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex min-h-12 items-center gap-2.5 rounded-full px-7"
            >
              <WhatsappIcon />
              {t.contact.wa[lang]}
            </a>
            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex min-h-12 items-center rounded-full px-7"
            >
              {t.contact.book[lang]}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-3">
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={social} style={{ ["--c" as string]: "#3DE3FF" }}>
                <LinkedinIcon className="size-5 text-cyan" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={social} style={{ ["--c" as string]: "#8C7BFF" }}>
                <GithubIcon className="size-5 text-[#8C7BFF]" />
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={social} style={{ ["--c" as string]: "#FFB547" }} aria-label={`${t.contact.emailLabel[lang]}: ${EMAIL}`}>
                <MailIcon className="size-5 text-amber" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        {ready ? (
          <div role="status" className="space-y-5 rounded-3xl border border-cyan/40 bg-panel/70 p-6 backdrop-blur sm:p-8">
            <span className="grid size-12 place-items-center rounded-full bg-cyan/15 text-cyan">
              <CheckIcon className="size-6" />
            </span>
            <h3 className="font-display text-2xl font-bold">{t.contact.readyTitle[lang]}</h3>
            <p className="text-muted">{t.contact.readyText[lang]}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6">
                <MailIcon />
                {t.contact.openGmail[lang]}
              </a>
              <a href={mailto} className="btn-ghost inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6">
                <MailIcon />
                {t.contact.openMailApp[lang]}
              </a>
              <button type="button" onClick={copy} className="btn-ghost inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6">
                {copied ? <CheckIcon /> : <CopyIcon />}
                {copied ? t.contact.copied[lang] : t.contact.copy[lang]}
              </button>
              <a
                href={whatsappLink(`${t.hero.wa[lang]}\n\n${body}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6"
              >
                <WhatsappIcon />
                {t.contact.viaWa[lang]}
              </a>
            </div>
            <button type="button" onClick={() => setReady(false)} className="cursor-pointer text-sm text-muted underline underline-offset-4 hover:text-text">
              {t.contact.edit[lang]}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5 rounded-3xl border border-line bg-panel/70 p-6 backdrop-blur sm:p-8">
            <label className="block text-sm font-semibold">
              {t.contact.name[lang]}
              <input required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
            </label>
            <label className="block text-sm font-semibold">
              {t.contact.email[lang]}
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="email" />
            </label>
            <label className="block text-sm font-semibold">
              {t.contact.what[lang]}
              <select value={what} onChange={(e) => setWhat(Number(e.target.value))} className={field}>
                {t.contact.options[lang].map((o, i) => (
                  <option key={o} value={i}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              {t.contact.message[lang]}
              <textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
            </label>
            <button type="submit" className="btn-primary inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7">
              <MailIcon />
              {t.contact.send[lang]}
            </button>
            <p className="text-xs text-muted">{t.contact.sendNote[lang]}</p>
          </form>
        )}
      </div>
      <footer className="border-t border-line px-5 py-6 text-center text-sm text-muted">
        © 2026 Eduardo Velásquez · {t.footer.rights[lang]}
      </footer>
    </section>
  );
}
