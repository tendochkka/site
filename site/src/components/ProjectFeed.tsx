import { projects } from "@/data/projects";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-motion";
import { ProjectCard } from "./ProjectCard";

export function ProjectFeed({ limit }: { limit?: number }) {
  const { t } = useI18n();
  const { ref, visible } = useReveal<HTMLDivElement>(0.25);
  const list = typeof limit === "number" ? projects.slice(0, limit) : projects;

  return (
    <section id="feed" aria-labelledby="feed-title" className="relative">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 ${visible ? "is-visible" : ""}`}
      >
        <p className="mono-label">{t("feed.label")}</p>
        <h2
          id="feed-title"
          className="mt-4 text-[clamp(2rem,6vw,4rem)] leading-[1] font-bold tracking-[-0.03em]"
        >
          {t("feed.title")}
        </h2>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground">{t("feed.intro")}</p>
      </div>

      <div>
        {list.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
