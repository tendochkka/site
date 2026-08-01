import { Link } from "@tanstack/react-router";
import { LogoWordmark } from "./Logo";
import { useI18n } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/data/translations";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <LogoWordmark />
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          <Link
            to="/projects"
            className="link-underline font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase hover:text-foreground"
          >
            {t("nav.projects")}
          </Link>
          <Link
            to="/about"
            className="link-underline font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase hover:text-foreground"
          >
            {t("nav.about")}
          </Link>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-mono text-[11px] tracking-[0.18em] text-accent uppercase"
          >
            {t("nav.contact")}
          </a>
        </nav>
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
          © {new Date().getFullYear()} Andrey · {t("footer.built")}
        </p>
      </div>
    </footer>
  );
}
