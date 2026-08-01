import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-motion";
import { Logo } from "./Logo";

const stack = [
  "Python",
  "SQLite",
  "SQL",
  "JavaScript",
  "TypeScript",
  "React",
  "CSS",
  "Git",
  "Linux",
];

export function About() {
  const { t } = useI18n();
  const { ref, visible } = useReveal<HTMLElement>(0.15);

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal relative border-t border-border px-5 py-24 sm:px-8 sm:py-32 ${visible ? "is-visible" : ""}`}
      aria-labelledby="about-title"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="mono-label">{t("about.label")}</p>
          <h2
            id="about-title"
            className="mt-4 text-[clamp(2rem,6vw,4rem)] leading-[1] font-bold tracking-[-0.03em]"
          >
            {t("about.title")}
            <span className="block text-gradient">{t("about.role")}</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glow-ring relative overflow-hidden rounded-xl border border-border bg-surface/60 p-7">
            <Logo size={36} className="text-accent" />
            <h3 className="mono-label mt-6">{t("about.principles")}</h3>
            <ul className="mt-4 space-y-3">
              {["about.pr1", "about.pr2", "about.pr3", "about.pr4"].map((k) => (
                <li key={k} className="flex gap-3 text-sm text-foreground/90">
                  <span className="font-mono text-accent" aria-hidden="true">
                    →
                  </span>
                  {t(k)}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mono-label">{t("about.stack")}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
