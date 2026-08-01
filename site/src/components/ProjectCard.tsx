import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { useI18n } from "@/lib/i18n";
import { useReveal, usePointer, useReducedMotion } from "@/hooks/use-motion";
import { StatusBadge } from "./StatusBadge";
import { Logo } from "./Logo";

interface Props {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: Props) {
  const { t, lang } = useI18n();
  const { ref, visible } = useReveal<HTMLElement>(0.12);
  const pointer = usePointer();
  const reduced = useReducedMotion();
  const flip = index % 2 === 1;
  const px = reduced ? 0 : pointer.x;
  const py = reduced ? 0 : pointer.y;
  const pending = project.status === "planned" || project.status === "in-development";

  return (
    <article
      ref={ref}
      className={`reveal group relative border-t border-border py-16 sm:py-24 ${visible ? "is-visible" : ""}`}
      aria-labelledby={`project-${project.id}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(700px circle at var(--gx, 50%) 40%, var(--accent-dim), transparent 65%)",
        }}
      />

      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 ${
          flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono-label">
              {t("feed.index")} {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mono-label text-accent">{project.type[lang]}</span>
            <StatusBadge status={project.status} />
          </div>

          <h3
            id={`project-${project.id}`}
            className="mt-5 text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.03em]"
          >
            <Link
              to="/projects/$projectId"
              params={{ projectId: project.id }}
              className="transition-colors duration-300 group-hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            {project.tagline[lang]}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("project.tech")}>
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-muted-foreground transition-colors duration-300 group-hover:border-accent/30"
              >
                {tech}
              </li>
            ))}
          </ul>

          <Link
            to="/projects/$projectId"
            params={{ projectId: project.id }}
            className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-foreground uppercase transition-colors hover:text-accent"
          >
            {t("feed.open")}
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* visual */}
        <Link
          to="/projects/$projectId"
          params={{ projectId: project.id }}
          aria-label={`${t("feed.open")}: ${project.title}`}
          className="group/vis relative block aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface"
          style={{ transform: `translate3d(${px * 10}px, ${py * 10}px, 0)` }}
        >
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute -inset-10 opacity-70 transition-transform duration-700 group-hover:scale-110"
            style={{
              background: `radial-gradient(500px circle at ${50 + project.accentIndex * 8}% ${40 + project.accentIndex * 6}%, var(--accent-glow), transparent 60%)`,
              filter: "blur(60px)",
            }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-5 p-8">
            <Logo size={56} className="anim-float text-accent" />
            <span className="text-center font-mono text-sm tracking-[0.24em] text-foreground/90 uppercase">
              {project.title}
            </span>
            {pending && (
              <span className="rounded-full border border-dashed border-accent/60 px-4 py-1.5 font-mono text-[10px] tracking-[0.24em] text-accent uppercase">
                {project.status === "planned" ? "Coming soon" : "In development"}
              </span>
            )}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-accent/10 to-transparent"
          />
        </Link>
      </div>
    </article>
  );
}
