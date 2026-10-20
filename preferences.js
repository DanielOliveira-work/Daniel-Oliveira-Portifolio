// Apply the saved theme before paint; storage may be unavailable in private contexts.
const preferences = {
  get(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};
function applyTheme(theme) {
  theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (document.body) document.body.dataset.theme = theme;
}
applyTheme(preferences.get('theme', 'dark'));

// Match the saved language before browser language detection or first paint.
document.documentElement.lang = preferences.get('lang', 'pt') === 'en' ? 'en' : 'pt-BR';
