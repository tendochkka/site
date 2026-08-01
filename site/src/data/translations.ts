import type { Lang, ProjectStatus } from "./projects";

export const TELEGRAM_URL = "https://t.me/tendochka";

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  ru: {
    "nav.home": "Главная",
    "nav.projects": "Проекты",
    "nav.about": "Обо мне",
    "nav.contact": "Связаться со мной",
    "nav.menu": "Меню",
    "nav.close": "Закрыть меню",
    "nav.langLabel": "Переключить язык",

    "hero.role": "Software Developer",
    "hero.name": "Андрей",
    "hero.title": "Андрей — Software Developer",
    "hero.subtitle":
      "Создаю программные продукты, автоматизирую процессы и превращаю идеи в работающие системы.",
    "hero.cta.projects": "Смотреть проекты",
    "hero.cta.contact": "Связаться со мной",
    "hero.scroll": "Прокрутите вниз",
    "hero.status": "Открыт к задачам",

    "feed.label": "Лента проектов",
    "feed.title": "Проекты",
    "feed.intro":
      "Каждый проект — отдельная система: задача, решение, технологии. Прокручивайте — они появляются один за другим.",
    "feed.open": "Открыть проект",
    "feed.all": "Все проекты",
    "feed.index": "Проект",

    "project.back": "Ко всем проектам",
    "project.type": "Тип проекта",
    "project.status": "Статус",
    "project.year": "Год",
    "project.overview": "Описание",
    "project.problem": "Задача",
    "project.solution": "Решение",
    "project.features": "Возможности",
    "project.tech": "Технологии",
    "project.link": "Открыть проект",
    "project.visual": "Визуальные материалы",
    "project.next": "Следующий проект",
    "project.cta": "Обсудить проект в Telegram",
    "project.notFound": "Проект не найден",

    "about.label": "Обо мне",
    "about.title": "Андрей",
    "about.role": "Software Developer",
    "about.p1":
      "Разрабатываю собственные программные системы: от логики хранения данных до интерфейса, с которым работает пользователь. Мне интересны не абстрактные упражнения, а задачи, у которых есть реальный результат.",
    "about.p2":
      "Основной фокус — автоматизация и системы учёта. Я предпочитаю проектировать данные до кода, писать предсказуемую логику и доводить проект до состояния, в котором им можно пользоваться каждый день.",
    "about.p3":
      "Развиваюсь в сторону полноценной инженерии: архитектура, чистая структура проекта, контроль версий, производительность и внимание к деталям интерфейса.",
    "about.principles": "Принципы",
    "about.pr1": "Сначала данные, потом код",
    "about.pr2": "Автоматизировать всё повторяемое",
    "about.pr3": "Работающая система важнее демонстрации",
    "about.pr4": "Читаемость кода — часть результата",
    "about.stack": "Рабочий стек",

    "contact.label": "Контакт",
    "contact.title": "Есть задача — давайте обсудим",
    "contact.text":
      "Единственный канал связи — Telegram. Пишите: проект, идея или вопрос по разработке.",
    "contact.cta": "Связаться со мной",
    "contact.handle": "@tendochka",

    "game.label": "Пасхалка",
    "game.title": "BIT-RUNNER",
    "game.intro": "Мини-игра. Уклоняйтесь от багов, собирайте коммиты.",
    "game.start": "Запустить",
    "game.restart": "Ещё раз",
    "game.close": "Закрыть",
    "game.score": "Счёт",
    "game.best": "Рекорд",
    "game.over": "GAME OVER",
    "game.hint": "Пробел / клик / тап — прыжок",
    "game.open": "Открыть мини-игру",

    "egg.hint": "Попробуйте ↑↑↓↓←→←→BA",
    "egg.found": "Секретный режим активирован",
    "egg.console": "Что-то спрятано в консоли…",

    "footer.rights": "Все права защищены",
    "footer.built": "Собрано на React + CSS",

    "status.completed": "Завершён",
    "status.in-development": "В разработке",
    "status.experimental": "Эксперимент",
    "status.planned": "Запланирован",
    "status.archived": "В архиве",

    "seo.home.title": "Андрей — Software Developer | Портфолио проектов",
    "seo.home.desc":
      "Цифровое пространство Андрея: программные продукты, автоматизация и системы учёта. Проекты, технологии и контакт в Telegram.",
  },
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Get in touch",
    "nav.menu": "Menu",
    "nav.close": "Close menu",
    "nav.langLabel": "Switch language",

    "hero.role": "Software Developer",
    "hero.name": "Andrey",
    "hero.title": "Andrey — Software Developer",
    "hero.subtitle":
      "I build software products, automate processes and turn ideas into working systems.",
    "hero.cta.projects": "View projects",
    "hero.cta.contact": "Get in touch",
    "hero.scroll": "Scroll down",
    "hero.status": "Open to work",

    "feed.label": "Project feed",
    "feed.title": "Projects",
    "feed.intro":
      "Every project is a separate system: the problem, the solution, the stack. Scroll — they arrive one by one.",
    "feed.open": "Open project",
    "feed.all": "All projects",
    "feed.index": "Project",

    "project.back": "All projects",
    "project.type": "Project type",
    "project.status": "Status",
    "project.year": "Year",
    "project.overview": "Overview",
    "project.problem": "Problem",
    "project.solution": "Solution",
    "project.features": "Capabilities",
    "project.tech": "Technologies",
    "project.link": "Open project",
    "project.visual": "Visuals",
    "project.next": "Next project",
    "project.cta": "Discuss this project on Telegram",
    "project.notFound": "Project not found",

    "about.label": "About",
    "about.title": "Andrey",
    "about.role": "Software Developer",
    "about.p1":
      "I build my own software systems — from the data layer to the interface a person actually uses. I am drawn to problems with a real outcome, not abstract exercises.",
    "about.p2":
      "My focus is automation and accounting systems. I design the data before the code, write predictable logic, and push a project until it is something you can use every day.",
    "about.p3":
      "I am growing toward full engineering practice: architecture, clean project structure, version control, performance and attention to interface detail.",
    "about.principles": "Principles",
    "about.pr1": "Data first, code second",
    "about.pr2": "Automate everything repeatable",
    "about.pr3": "A working system beats a demo",
    "about.pr4": "Readable code is part of the result",
    "about.stack": "Working stack",

    "contact.label": "Contact",
    "contact.title": "Got a problem worth solving?",
    "contact.text":
      "Telegram is the single channel. Write to me: a project, an idea or a development question.",
    "contact.cta": "Get in touch",
    "contact.handle": "@tendochka",

    "game.label": "Easter egg",
    "game.title": "BIT-RUNNER",
    "game.intro": "A mini-game. Dodge the bugs, collect the commits.",
    "game.start": "Start",
    "game.restart": "Play again",
    "game.close": "Close",
    "game.score": "Score",
    "game.best": "Best",
    "game.over": "GAME OVER",
    "game.hint": "Space / click / tap to jump",
    "game.open": "Open mini-game",

    "egg.hint": "Try ↑↑↓↓←→←→BA",
    "egg.found": "Secret mode activated",
    "egg.console": "Something is hidden in the console…",

    "footer.rights": "All rights reserved",
    "footer.built": "Built with React + CSS",

    "status.completed": "Completed",
    "status.in-development": "In Development",
    "status.experimental": "Experimental",
    "status.planned": "Planned",
    "status.archived": "Archived",

    "seo.home.title": "Andrey — Software Developer | Project Portfolio",
    "seo.home.desc":
      "Andrey's digital space: software products, automation and inventory systems. Projects, technologies and a direct Telegram contact.",
  },
};

export function statusKey(status: ProjectStatus) {
  return `status.${status}`;
}
