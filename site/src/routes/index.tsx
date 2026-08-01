import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProjectFeed } from "@/components/ProjectFeed";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Андрей — Software Developer | Портфолио проектов" },
      {
        name: "description",
        content:
          "Цифровое пространство Андрея: программные продукты, автоматизация и системы учёта. Проекты, технологии и контакт в Telegram.",
      },
      { property: "og:title", content: "Андрей — Software Developer" },
      {
        property: "og:description",
        content:
          "Создаю программные продукты, автоматизирую процессы и превращаю идеи в работающие системы.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ProjectFeed limit={3} />
      <About />
      <Contact />
    </>
  );
}
