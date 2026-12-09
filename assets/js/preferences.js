const preferences = {
  get(key) {
    try {
      return localStorage.getItem(`owls-${key}`);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`owls-${key}`, value);
    } catch {
      // Controls still work when storage is unavailable.
    }
  },
  applyTheme(theme) {
    const root = document.documentElement;
    if (theme === "light" || theme === "dark") {
      root.dataset.theme = theme;
    } else {
      delete root.dataset.theme;
    }
  },
};

preferences.applyTheme(preferences.get("theme"));

// Keep English fallback content out of the first paint for returning Arabic visitors.
const initialLanguage = preferences.get("language") === "ar" ? "ar" : "en";
if (initialLanguage === "ar") {
  const page = document.documentElement;
  page.lang = "ar";
  page.dir = "rtl";
  page.classList.add("localizing");
  document.addEventListener("DOMContentLoaded", () => {
    // Restore the usable English page if a deferred script failed to load.
    if (page.classList.contains("localizing")) {
      page.lang = "en";
      page.dir = "ltr";
      page.classList.remove("localizing");
    }
  }, { once: true });
}
