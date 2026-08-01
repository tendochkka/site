import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Обо мне — Андрей, Software Developer" },
      {
        name: "description",
        content:
          "Андрей — Software Developer: подход к разработке, интерес к автоматизации и собственным системам, рабочий стек технологий.",
      },
      { property: "og:title", content: "Обо мне — Андрей, Software Developer" },
      {
        property: "og:description",
        content: "Подход к разработке, автоматизация, собственные системы и рабочий стек.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-16">
      <About />
      <Contact />
    </div>
  );
}
