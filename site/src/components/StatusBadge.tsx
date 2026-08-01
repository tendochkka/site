import type { ProjectStatus } from "@/data/projects";
import { useI18n } from "@/lib/i18n";

const styles: Record<ProjectStatus, string> = {
  completed: "border-accent/40 text-accent",
  "in-development": "border-[var(--accent-secondary)]/50 text-[var(--accent-secondary)]",
  experimental: "border-border text-foreground",
  planned: "border-border text-muted-foreground",
  archived: "border-border text-muted-foreground",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useI18n();
  const pending = status === "planned" || status === "in-development";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${styles[status]}`}
    >
      {pending && (
        <span className="anim-pulse-glow h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {t(`status.${status}`)}
    </span>
  );
}
