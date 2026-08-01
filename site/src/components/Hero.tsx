import { Link } from "@tanstack/react-router";
import { Send, ArrowDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/data/translations";
import { usePointer, useScrollY, useReducedMotion } from "@/hooks/use-motion";

const codeLines = [
  "const andrey = {",
  '  role: "Software Developer",',
  '  focus: ["systems", "automation"],',
  "  ship: () => reality,",
  "};",
];

export function Hero() {
  const { t } = useI18n();
  const pointer = usePointer();
  const scrollY = useScrollY();
  const reduced = useReducedMotion();

  const px = reduced ? 0 : pointer.x;
  const py = reduced ? 0 : pointer.y;
  const sy = reduced ? 0 : Math.min(scrollY, 900);

  return (
    <section
      className="grid-bg relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-28 pb-20 sm:px-8"
      aria-labelledby="hero-title"
    >
      {/* decorative parallax layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="anim-pulse-glow absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[150px]"
          style={{ transform: `translate3d(${px * 30}px, ${py * 30 - sy * 0.15}px, 0)` }}
        />
        <div
          className="anim-pulse-glow absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-[var(--accent-secondary)]/15 blur-[150px]"
          style={{ transform: `translate3d(${px * -40}px, ${py * -25 - sy * 0.08}px, 0)` }}
        />
        <div
          className="anim-spin-slow absolute top-1/2 right-[8%] hidden h-72 w-72 rounded-full border border-accent/20 lg:block"
          style={{ transform: `translate3d(${px * -55}px, ${py * -55 - sy * 0.25}px, 0)` }}
        >
          <span className="absolute -top-1 left-1/2 block h-2 w-2 -translate-x-1/2 rounded-full bg-accent" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            className="reveal is-visible mono-label inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5"
            style={{ "--reveal-delay": "40ms" } as React.CSSProperties}
          >
            <span className="anim-pulse-glow h-1.5 w-1.5 rounded-full bg-accent" />
            {t("hero.status")}
          </p>

          <h1
            id="hero-title"
            className="reveal is-visible mt-7 text-[clamp(2.6rem,8vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.03em]"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <span className="block">{t("hero.name")}</span>
            <span className="text-gradient block">{t("hero.role")}</span>
          </h1>

          <p
            className="reveal is-visible mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ "--reveal-delay": "260ms" } as React.CSSProperties}
          >
            {t("hero.subtitle")}
          </p>

          <div
            className="reveal is-visible mt-10 flex flex-wrap gap-3"
            style={{ "--reveal-delay": "380ms" } as React.CSSProperties}
          >
            <Link
              to="/projects"
              className="glow-ring inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 font-mono text-[11px] font-semibold tracking-[0.18em] text-accent-foreground uppercase transition-transform duration-300 hover:-translate-y-1"
            >
              {t("hero.cta.projects")}
              <ArrowDown size={14} aria-hidden="true" className="-rotate-90" />
            </Link>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-7 py-4 font-mono text-[11px] font-semibold tracking-[0.18em] text-foreground uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <Send size={14} aria-hidden="true" />
              {t("hero.cta.contact")}
            </a>
          </div>
        </div>

        {/* terminal card */}
        <div
          className="reveal is-visible relative hidden lg:block"
          style={
            {
              "--reveal-delay": "500ms",
              transform: `translate3d(${px * -18}px, ${py * -18 - sy * 0.05}px, 0) rotateX(${py * -2}deg) rotateY(${px * 3}deg)`,
            } as React.CSSProperties
          }
        >
          <div className="glow-ring relative overflow-hidden rounded-xl border border-border bg-surface/70 backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-secondary)]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              <span className="ml-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                andrey.ts
              </span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-muted-foreground">
              {codeLines.map((line, i) => (
                <div
                  key={line}
                  className="reveal is-visible"
                  style={{ "--reveal-delay": `${700 + i * 110}ms` } as React.CSSProperties}
                >
                  <span className="mr-4 inline-block w-4 text-right opacity-30">{i + 1}</span>
                  <span className={i === 1 || i === 2 ? "text-accent" : ""}>{line}</span>
                </div>
              ))}
              <div>
                <span className="mr-4 inline-block w-4 text-right opacity-30">6</span>
                <span className="anim-caret text-accent">▍</span>
              </div>
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#feed"
        className="mono-label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 hover:text-accent sm:flex"
      >
        {t("hero.scroll")}
        <ArrowDown size={13} className="anim-float" aria-hidden="true" />
      </a>
    </section>
  );
}
