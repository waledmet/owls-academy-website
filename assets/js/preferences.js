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
