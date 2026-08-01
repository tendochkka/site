import { Send } from "lucide-react";
import { Logo } from "./Logo";
import { useI18n } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/data/translations";
import { useReveal } from "@/hooks/use-motion";

export function Contact() {
  const { t } = useI18n();
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal relative overflow-hidden border-t border-border px-5 py-28 sm:px-8 ${visible ? "is-visible" : ""}`}
      aria-labelledby="contact-title"
    >
      <div
        aria-hidden="true"
        className="anim-pulse-glow pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[130px]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <Logo size={44} className="anim-float mx-auto text-accent" />
        <p className="mono-label mt-8">{t("contact.label")}</p>
        <h2
          id="contact-title"
          className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-5xl"
        >
          {t("contact.title")}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground">
          {t("contact.text")}
        </p>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="glow-ring mt-10 inline-flex items-center gap-3 rounded-md bg-accent px-8 py-4 font-mono text-xs font-semibold tracking-[0.18em] text-accent-foreground uppercase transition-transform duration-300 hover:-translate-y-1"
        >
          <Send size={15} aria-hidden="true" />
          {t("contact.cta")}
        </a>
        <p className="mt-4 font-mono text-xs tracking-[0.2em] text-muted-foreground">
          {t("contact.handle")}
        </p>
      </div>
    </section>
  );
}
