export type Lang = "ru" | "en";

export type ProjectStatus =
  | "completed"
  | "in-development"
  | "experimental"
  | "planned"
  | "archived";

export interface Localized {
  ru: string;
  en: string;
}

export interface LocalizedList {
  ru: string[];
  en: string[];
}

export interface Project {
  id: string;
  title: string;
  type: Localized;
  status: ProjectStatus;
  year: string;
  featured?: boolean;
  tagline: Localized;
  description: Localized;
  problem: Localized;
  solution: Localized;
  features: LocalizedList;
  technologies: string[];
  link?: string;
  accentIndex: number;
}

export const projects: Project[] = [
  {
    id: "maz-storage-pro",
    title: "MAZ-STORAGE-PRO",
    type: { ru: "Система учёта", en: "Inventory System" },
    status: "in-development",
    year: "2026",
    featured: true,
    accentIndex: 0,
    tagline: {
      ru: "Складская система учёта с собственной базой данных и логикой движения товара.",
      en: "Warehouse inventory system with its own database and stock-movement logic.",
    },
    description: {
      ru: "MAZ-STORAGE-PRO — программный продукт для учёта складских позиций: приход, расход, остатки, история операций и отчётность. Система построена вокруг локальной базы данных и работает автономно, без внешних сервисов.",
      en: "MAZ-STORAGE-PRO is a software product for warehouse accounting: inbound, outbound, stock levels, operation history and reporting. It is built around a local database and runs autonomously, without external services.",
    },
    problem: {
      ru: "Учёт складских остатков часто ведётся в таблицах: данные теряются, история операций не сохраняется, ошибки обнаруживаются слишком поздно, а масштабировать такой подход невозможно.",
      en: "Warehouse stock is often tracked in spreadsheets: data gets lost, operation history is not preserved, mistakes surface too late, and the approach simply does not scale.",
    },
    solution: {
      ru: "Разработана автономная система учёта с нормализованной схемой данных, транзакционными операциями прихода и расхода, валидацией ввода и полным журналом изменений. Каждая операция фиксируется и может быть восстановлена.",
      en: "An autonomous accounting system with a normalized data schema, transactional inbound/outbound operations, input validation and a full change log. Every operation is recorded and can be reconstructed.",
    },
    features: {
      ru: [
        "Каталог позиций с категориями и артикулами",
        "Приход и расход товара с проверкой остатков",
        "Полная история операций и аудит изменений",
        "Поиск и фильтрация по складской базе",
        "Отчёты по остаткам и движению",
        "Локальное хранение данных без внешних сервисов",
        "Резервное копирование базы",
      ],
      en: [
        "Item catalog with categories and SKUs",
        "Inbound and outbound flow with stock validation",
        "Full operation history and change audit",
        "Search and filtering across the warehouse base",
        "Stock and movement reports",
        "Local data storage with no external services",
        "Database backups",
      ],
    },
    technologies: ["Python", "SQLite", "SQL", "Tkinter", "Git"],
  },
  {
    id: "task-automation-suite",
    title: "AUTOMATION-SUITE",
    type: { ru: "Автоматизация", en: "Automation" },
    status: "completed",
    year: "2025",
    accentIndex: 1,
    tagline: {
      ru: "Набор скриптов, который забирает рутину: файлы, отчёты, повторяющиеся операции.",
      en: "A script toolkit that removes routine: files, reports, repetitive operations.",
    },
    description: {
      ru: "Коллекция инструментов автоматизации для повседневных задач: обработка и сортировка файлов, генерация отчётов, пакетные операции над данными.",
      en: "A collection of automation tools for everyday tasks: file processing and sorting, report generation, batch data operations.",
    },
    problem: {
      ru: "Рутинные операции отнимают часы в неделю и провоцируют ошибки при ручном повторении.",
      en: "Routine operations eat hours every week and invite mistakes when repeated by hand.",
    },
    solution: {
      ru: "Модульные скрипты с единым конфигом и логированием: запускаются вручную или по расписанию и выполняют работу детерминированно.",
      en: "Modular scripts with a single config and logging: run manually or on a schedule, executing the work deterministically.",
    },
    features: {
      ru: [
        "Пакетная обработка файлов",
        "Генерация отчётов",
        "Конфигурация без правки кода",
        "Логирование всех запусков",
        "Запуск по расписанию",
      ],
      en: [
        "Batch file processing",
        "Report generation",
        "Configuration without touching code",
        "Logging of every run",
        "Scheduled execution",
      ],
    },
    technologies: ["Python", "Pandas", "CLI", "Git"],
  },
  {
    id: "dev-space",
    title: "DEV-SPACE",
    type: { ru: "Веб-приложение", en: "Web Application" },
    status: "completed",
    year: "2026",
    accentIndex: 2,
    tagline: {
      ru: "Цифровое пространство, в котором вы находитесь прямо сейчас.",
      en: "The digital space you are standing in right now.",
    },
    description: {
      ru: "Интерактивное портфолио-пространство: лента проектов, параллакс, реакция на курсор, двуязычный контент и встроенные интерактивные элементы.",
      en: "An interactive portfolio space: a project feed, parallax, cursor interaction, bilingual content and built-in interactive elements.",
    },
    problem: {
      ru: "Стандартное портфолио не показывает то, что разработчик реально умеет делать с интерфейсом.",
      en: "A standard portfolio never shows what a developer can actually do with an interface.",
    },
    solution: {
      ru: "Сайт спроектирован как продукт: дизайн-система в CSS-переменных, данные проектов вынесены отдельно, анимации подчинены единому языку и уважают prefers-reduced-motion.",
      en: "The site is designed as a product: a design system in CSS variables, project data kept separate, animations following one visual language and respecting prefers-reduced-motion.",
    },
    features: {
      ru: [
        "Интерактивная лента проектов",
        "RU / EN локализация без перезагрузки",
        "Параллакс и cursor interaction",
        "Страницы проектов с отдельными metadata",
        "Мини-игра и пасхалки",
        "Полная адаптивность 360–1920 px",
      ],
      en: [
        "Interactive project feed",
        "RU / EN localization with no reload",
        "Parallax and cursor interaction",
        "Project pages with dedicated metadata",
        "Mini-game and easter eggs",
        "Full responsiveness from 360 to 1920 px",
      ],
    },
    technologies: ["React", "TypeScript", "CSS", "TanStack Router", "Vite"],
  },
  {
    id: "algo-lab",
    title: "ALGO-LAB",
    type: { ru: "Эксперимент", en: "Experimental" },
    status: "experimental",
    year: "2025",
    accentIndex: 3,
    tagline: {
      ru: "Полигон для алгоритмов и визуализации структур данных.",
      en: "A playground for algorithms and data-structure visualization.",
    },
    description: {
      ru: "Экспериментальная площадка: реализация и визуализация алгоритмов сортировки, поиска и графовых обходов с пошаговым выполнением.",
      en: "An experimental sandbox: implementation and visualization of sorting, search and graph-traversal algorithms with step-by-step execution.",
    },
    problem: {
      ru: "Алгоритмы плохо усваиваются в виде текста — нужна наблюдаемая динамика.",
      en: "Algorithms are hard to internalize as text — you need observable dynamics.",
    },
    solution: {
      ru: "Пошаговый исполнитель с визуализацией состояния структуры данных на каждой итерации.",
      en: "A step executor that visualizes the state of the data structure on every iteration.",
    },
    features: {
      ru: [
        "Визуализация сортировок",
        "Обходы графов",
        "Пошаговое выполнение",
        "Сравнение сложности",
      ],
      en: [
        "Sorting visualization",
        "Graph traversals",
        "Step-by-step execution",
        "Complexity comparison",
      ],
    },
    technologies: ["Python", "JavaScript", "Canvas"],
  },
  {
    id: "desk-tracker",
    title: "DESK-TRACKER",
    type: { ru: "Desktop-приложение", en: "Desktop Application" },
    status: "planned",
    year: "2026",
    accentIndex: 4,
    tagline: {
      ru: "Локальный трекер задач и времени без облака и подписок.",
      en: "A local task and time tracker with no cloud and no subscriptions.",
    },
    description: {
      ru: "Планируемое desktop-приложение для учёта задач и рабочего времени с локальным хранением и офлайн-режимом.",
      en: "A planned desktop application for tracking tasks and working time with local storage and offline mode.",
    },
    problem: {
      ru: "Большинство трекеров требуют аккаунт, подписку и постоянное соединение.",
      en: "Most trackers demand an account, a subscription and a constant connection.",
    },
    solution: {
      ru: "Автономное приложение: данные остаются на устройстве, экспорт в открытые форматы, никакой телеметрии.",
      en: "A standalone app: data stays on the device, export to open formats, zero telemetry.",
    },
    features: {
      ru: [
        "Задачи и таймеры",
        "Статистика по периодам",
        "Экспорт в CSV",
        "Полностью офлайн",
      ],
      en: [
        "Tasks and timers",
        "Statistics by period",
        "CSV export",
        "Fully offline",
      ],
    },
    technologies: ["Python", "SQLite", "Qt"],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
