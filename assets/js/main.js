const root = document.documentElement;
const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector("#menu-toggle");
const languageToggle = document.querySelector("#language-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const controls = document.querySelector(".controls");
const compactHeader = matchMedia("(max-width: 900px)");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const catalog = document.querySelector("#course-catalog");
const emptyCatalog = catalog.firstElementChild;
const footerRepositories = document.querySelector("#footer-repositories");
let language = initialLanguage;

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

function localized(field) {
  const value = field?.[language];
  return typeof value === "string" ? value.trim() : "";
}

function publicLink(value) {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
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
  catalog.replaceChildren();
  const repositories = new Map();

  for (const course of courses) {
    if (course?.status !== "published" || typeof course.id !== "string" || !course.id.trim()) continue;
    const title = localized(course.title);
    if (!title) continue;

    const card = element("article", null, "card course");
    card.id = `course-${course.id}`;

    if (typeof course.thumbnail === "string" && course.thumbnail.trim()) {
      const image = element("img");
      image.src = course.thumbnail;
      image.alt = "";
      image.loading = "lazy";
      card.append(image);
    }

    card.append(element("h3", title));
    const description = localized(course.description);
    if (description) card.append(element("p", description));
    const detailsText = ["category", "level"].flatMap(key => {
      const value = localized(course[key]);
      return value ? [`${translate(key)} · ${value}`] : [];
    });
    if (detailsText.length) card.append(element("p", detailsText.join(" / ")));

    const date = courseDate(course.publicationDate);
    if (date) card.append(date);

    const actions = element("div", null, "actions");
    if (publicLink(course.youtubePlaylistUrl)) {
      actions.append(courseLink(translate("playlist"), course.youtubePlaylistUrl, "button primary"));
    }
    if (publicLink(course.githubRepositoryUrl)) {
      actions.append(courseLink(translate("repository"), course.githubRepositoryUrl, "button"));
      repositories.set(course.githubRepositoryUrl, title);
    }
    if (actions.childElementCount) card.append(actions);

    if (Array.isArray(course.lessons)) {
      const lessons = element("ol");
      for (const lesson of course.lessons) {
        const label = localized(lesson?.title);
        if (!label) continue;
        const item = element("li");
        item.append(publicLink(lesson.url) ? courseLink(label, lesson.url) : label);
        lessons.append(item);
      }
      if (lessons.childElementCount) {
        const details = element("details");
        details.append(element("summary", translate("lessons")), lessons);
        card.append(details);
      }
    }
    catalog.append(card);
  }

  if (!catalog.childElementCount) {
    for (const node of emptyCatalog.querySelectorAll("[data-text]")) {
      node.textContent = translate(node.dataset.text);
    }
    catalog.append(emptyCatalog);
  }
  footerRepositories.replaceChildren();
  for (const [url, title] of repositories) {
    footerRepositories.append(courseLink(`${translate("repository")} · ${title}`, url));
  }
  footerRepositories.hidden = !repositories.size;
}

function labelControl(control, key) {
  const label = translate(key);
  control.setAttribute("aria-label", label);
  control.title = label;
}

function renderTheme() {
  const dark = (root.dataset.theme || (systemTheme.matches ? "dark" : "light")) === "dark";
  themeToggle.querySelector('[data-icon="sun"]').toggleAttribute("hidden", !dark);
  themeToggle.querySelector('[data-icon="moon"]').toggleAttribute("hidden", dark);
  labelControl(themeToggle, dark ? "switchToLight" : "switchToDark");
}

function renderLanguage() {
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  for (const node of document.querySelectorAll("[data-text]")) {
    const value = translate(node.dataset.text);
    node.textContent = value;
    if (node.dataset.text === "arabicName") node.hidden = !value;
  }
  document.querySelector("#language-code").textContent = language === "ar" ? "EN" : "AR";
  labelControl(languageToggle, "switchLanguage");
  renderTheme();
  labelControl(menuToggle, navigation.classList.contains("is-open") ? "closeMenu" : "openMenu");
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
  menuToggle.querySelector('[data-icon="open"]').toggleAttribute("hidden", open);
  menuToggle.querySelector('[data-icon="close"]').toggleAttribute("hidden", !open);
  labelControl(menuToggle, open ? "closeMenu" : "openMenu");
}

function layoutNavigation() {
  const focused = document.activeElement;
  const navFocused = navigation.contains(focused);
  setMenu(false);
  // Move the same nav links so keyboard order follows each layout.
  if (compactHeader.matches) {
    controls.after(navigation);
    if (navFocused) menuToggle.focus();
  } else {
    controls.before(navigation);
    if (navFocused) focused.focus();
    if (focused === menuToggle) navigation.querySelector("a").focus();
  }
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
document.querySelector(".site-header").addEventListener("focusout", event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
compactHeader.addEventListener("change", layoutNavigation);

languageToggle.addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  preferences.set("language", language);
  renderLanguage();
  renderCourses();
});

themeToggle.addEventListener("click", () => {
  const current = root.dataset.theme || (systemTheme.matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  preferences.applyTheme(next);
  preferences.set("theme", next);
  renderTheme();
});
systemTheme.addEventListener("change", renderTheme);

renderLanguage();
root.classList.add("js");
controls.hidden = false;
layoutNavigation();
root.classList.remove("localizing");
renderCourses();
