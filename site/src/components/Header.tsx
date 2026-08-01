import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Send } from "lucide-react";
import { LogoWordmark } from "./Logo";
import { useI18n } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/data/translations";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/projects", key: "nav.projects" },
  { to: "/about", key: "nav.about" },
] as const;

export function Header() {
  const { t, lang, toggle } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="Andrey — Software Developer" className="shrink-0">
          <LogoWordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="link-underline font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              data-active={pathname === l.to}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={t("nav.langLabel")}
            className="rounded-md border border-border px-2.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <span className={lang === "ru" ? "text-accent" : ""}>RU</span>
            <span className="mx-1 opacity-40">/</span>
            <span className={lang === "en" ? "text-accent" : ""}>EN</span>
          </button>

          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-accent-foreground uppercase transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            <Send size={13} aria-hidden="true" />
            {t("nav.contact")}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="rounded-md border border-border p-2 text-foreground md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="border-b border-border/60 py-4 font-mono text-sm tracking-[0.16em] text-foreground uppercase last:border-0"
              >
                {t(l.key)}
              </Link>
            ))}
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-accent-foreground uppercase"
            >
              <Send size={14} aria-hidden="true" />
              {t("nav.contact")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
