import { createFileRoute } from "@tanstack/react-router";
import { ProjectFeed } from "@/components/ProjectFeed";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Проекты — Андрей, Software Developer" },
      {
        name: "description",
        content:
          "Лента проектов Андрея: MAZ-STORAGE-PRO, автоматизация, веб- и desktop-приложения, эксперименты. Задачи, решения и технологии каждого проекта.",
      },
      { property: "og:title", content: "Проекты — Андрей, Software Developer" },
      {
        property: "og:description",
        content: "Интерактивная лента программных проектов: задача, решение, технологии.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectFeed />
      <Contact />
    </div>
  );
}
