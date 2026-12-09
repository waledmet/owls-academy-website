const root = document.documentElement;
const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector("#menu-toggle");
const languageToggle = document.querySelector("#language-toggle");
const themeSelect = document.querySelector("#theme-select");
const catalog = document.querySelector("#course-catalog");
const emptyCatalog = catalog.firstElementChild;
const footerRepositories = document.querySelector("#footer-repositories");
let language = preferences.get("language") === "en" ? "en" : "ar";

function translate(key) {
  return translations[key][language];
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function courseLink(label, url, className) {
  const link = element("a", label, className);
  link.href = url;
  return link;
}

function courseDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    return null;
  }

  const date = element("time", new Intl.DateTimeFormat(language, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(parsed));
  date.dateTime = value;
  return date;
}

function renderCourses() {
  const published = courses.filter(course => course.status === "published");
  catalog.replaceChildren();
  const repositories = new Map();

  for (const course of published) {
    const card = element("article", null, "card course");
    const title = course.title[language];
    card.id = `course-${course.id}`;

    if (course.thumbnail) {
      const image = element("img");
      image.src = course.thumbnail;
      image.alt = "";
      image.loading = "lazy";
      card.append(image);
    }

    card.append(element("h3", title), element("p", course.description[language]));
    card.append(element("p", [
      `${translate("category")} · ${course.category[language]}`,
      `${translate("level")} · ${course.level[language]}`,
    ].join(" / ")));

    const date = courseDate(course.publicationDate);
    if (date) card.append(date);

    const actions = element("div", null, "actions");
    if (course.youtubePlaylistUrl) {
      actions.append(courseLink(translate("playlist"), course.youtubePlaylistUrl, "button primary"));
    }
    if (course.githubRepositoryUrl) {
      actions.append(courseLink(translate("repository"), course.githubRepositoryUrl, "button"));
      repositories.set(course.githubRepositoryUrl, title);
    }
    if (actions.childElementCount) card.append(actions);

    if (course.lessons.length) {
      const details = element("details");
      const lessons = element("ol");
      for (const lesson of course.lessons) {
        const item = element("li");
        const label = lesson.title[language];
        item.append(lesson.url ? courseLink(label, lesson.url) : label);
        lessons.append(item);
      }
      details.append(element("summary", translate("lessons")), lessons);
      card.append(details);
    }
    catalog.append(card);
  }

  if (!published.length) catalog.append(emptyCatalog);
  footerRepositories.replaceChildren();
  for (const [url, title] of repositories) {
    footerRepositories.append(courseLink(`${translate("repository")} · ${title}`, url));
  }
  footerRepositories.hidden = !repositories.size;
}

function renderLanguage() {
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  renderCourses();
  for (const node of document.querySelectorAll("[data-text]")) {
    node.textContent = translate(node.dataset.text);
  }
  languageToggle.lang = language === "ar" ? "en" : "ar";
  document.title = translate("pageTitle");
  for (const meta of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) {
    meta.content = document.title;
  }
  for (const meta of document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')) {
    meta.content = translate("description");
  }
  document.querySelector('meta[property="og:locale"]').content = language === "ar" ? "ar_SA" : "en_US";
  document.querySelector('meta[property="og:locale:alternate"]').content = language === "ar" ? "en_US" : "ar_SA";
}

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => setMenu(!navigation.classList.contains("is-open")));
navigation.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !navigation.classList.contains("is-open")) return;
  const target = document.getElementById(link.hash.slice(1));
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  setMenu(false);
});
document.querySelector(".site-header").addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));

languageToggle.addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  preferences.set("language", language);
  renderLanguage();
});

const savedTheme = preferences.get("theme");
themeSelect.value = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "system";
themeSelect.addEventListener("change", () => {
  preferences.set("theme", themeSelect.value);
  preferences.applyTheme(themeSelect.value);
});

renderLanguage();
root.classList.add("js");
document.querySelector(".controls").hidden = false;
