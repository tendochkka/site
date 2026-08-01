import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Send } from "lucide-react";
import { getProject, projects, type Project } from "@/data/projects";
import { useI18n } from "@/lib/i18n";
import { TELEGRAM_URL } from "@/data/translations";
import { StatusBadge } from "@/components/StatusBadge";
import { Logo } from "@/components/Logo";
import { useReveal, usePointer, useReducedMotion } from "@/hooks/use-motion";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) return {};
    const title = `${project.title} — ${project.type.ru} | Андрей, Software Developer`;
    const description = project.tagline.ru;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${project.title} — проект Андрея` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const { t, lang } = useI18n();
  const pointer = usePointer();
  const reduced = useReducedMotion();
  const body = useReveal<HTMLDivElement>(0.05);

  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length]!;
  const px = reduced ? 0 : pointer.x;
  const py = reduced ? 0 : pointer.y;

  return (
    <article className="pt-16">
      <header className="grid-bg relative overflow-hidden border-b border-border px-5 py-20 sm:px-8 sm:py-28">
        <div
          aria-hidden="true"
          className="anim-pulse-glow pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[140px]"
          style={{ transform: `translate3d(${px * 30}px, ${py * 30}px, 0)` }}
        />
        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="mono-label inline-flex items-center gap-2 hover:text-accent"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            {t("project.back")}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mono-label text-accent">{project.type[lang]}</span>
            <StatusBadge status={project.status} />
            <span className="mono-label">{project.year}</span>
          </div>

          <h1 className="reveal is-visible mt-5 text-[clamp(2.4rem,8vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.035em]">
            {project.title}
          </h1>
          <p className="reveal is-visible mt-6 max-w-2xl text-lg text-muted-foreground">
            {project.tagline[lang]}
          </p>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase hover:border-accent hover:text-accent"
            >
              {t("project.link")}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div
        ref={body.ref}
        className={`reveal mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] ${body.visible ? "is-visible" : ""}`}
      >
        <div className="space-y-12">
          <section aria-labelledby="ov">
            <h2 id="ov" className="mono-label">
              {t("project.overview")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {project.description[lang]}
            </p>
          </section>

          <section aria-labelledby="pb">
            <h2 id="pb" className="mono-label">
              {t("project.problem")}
            </h2>
            <p className="mt-4 border-l-2 border-destructive/50 pl-5 text-base leading-relaxed text-muted-foreground">
              {project.problem[lang]}
            </p>
          </section>

          <section aria-labelledby="sl">
            <h2 id="sl" className="mono-label">
              {t("project.solution")}
            </h2>
            <p className="mt-4 border-l-2 border-accent pl-5 text-base leading-relaxed text-muted-foreground">
              {project.solution[lang]}
            </p>
          </section>

          <section aria-labelledby="ft">
            <h2 id="ft" className="mono-label">
              {t("project.features")}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features[lang].map((f) => (
                <li
                  key={f}
                  className="flex gap-3 rounded-lg border border-border bg-surface/60 p-4 text-sm text-foreground/90 transition-colors hover:border-accent/40"
                >
                  <span className="font-mono text-accent" aria-hidden="true">
                    ▸
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8">
          <div
            className="glow-ring relative aspect-square overflow-hidden rounded-xl border border-border bg-surface"
            style={{ transform: `translate3d(${px * 8}px, ${py * 8}px, 0)` }}
            aria-label={t("project.visual")}
          >
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="absolute -inset-8 opacity-70"
              style={{
                background: "radial-gradient(420px circle at 55% 45%, var(--accent-glow), transparent 60%)",
                filter: "blur(50px)",
              }}
            />
            <div className="relative flex h-full flex-col items-center justify-center gap-4">
              <Logo size={64} className="anim-float text-accent" />
              <span className="font-mono text-xs tracking-[0.26em] text-foreground/90 uppercase">
                {project.title}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface/60 p-6">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="mono-label">{t("project.type")}</dt>
                <dd className="mt-1 text-foreground">{project.type[lang]}</dd>
              </div>
              <div>
                <dt className="mono-label">{t("project.status")}</dt>
                <dd className="mt-2">
                  <StatusBadge status={project.status} />
                </dd>
              </div>
              <div>
                <dt className="mono-label">{t("project.year")}</dt>
                <dd className="mt-1 font-mono text-foreground">{project.year}</dd>
              </div>
              <div>
                <dt className="mono-label">{t("project.tech")}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-accent-foreground uppercase transition-transform hover:-translate-y-0.5"
            >
              <Send size={14} aria-hidden="true" />
              {t("project.cta")}
            </a>
          </div>
        </aside>
      </div>

      <Link
        to="/projects/$projectId"
        params={{ projectId: next.id }}
        className="group block border-t border-border px-5 py-16 sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div>
            <span className="mono-label">{t("project.next")}</span>
            <p className="mt-3 text-[clamp(1.5rem,4vw,2.6rem)] font-bold tracking-tight transition-colors group-hover:text-accent">
              {next.title}
            </p>
          </div>
          <ArrowUpRight
            size={34}
            aria-hidden="true"
            className="shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:text-accent"
          />
        </div>
      </Link>
    </article>
  );
}
