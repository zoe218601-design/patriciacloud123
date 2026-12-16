/* Shared theme and safe preferences. Load in <head> before the stylesheets. */
(function () {
  'use strict';
  const root = document.documentElement;
  const memory = Object.create(null);
  const preferences = {
    get(key) {
      try { return localStorage.getItem(key) ?? memory[key] ?? null; }
      catch (_) { return memory[key] ?? null; }
    },
    set(key, value) {
      memory[key] = value;
      try { localStorage.setItem(key, value); } catch (_) { /* Storage can be disabled. */ }
    }
  };
  window.SitePreferences = preferences;
  const saved = preferences.get('site-theme') || preferences.get('theme');
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';

  function updateButton() {
    const button = document.getElementById('themeToggle');
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    const language = root.lang.toLowerCase();
    const text = language.startsWith('en')
      ? (dark ? 'Switch to light theme' : 'Switch to dark theme')
      : language === 'zh-tw'
        ? (dark ? '切換為亮色主題' : '切換為暗色主題')
        : (dark ? '切换为亮色主题' : '切换为暗色主题');
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-label', text);
    button.title = text;
    button.setAttribute('aria-pressed', String(dark));
  }

  function setTheme(theme, persist) {
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    if (persist) preferences.set('site-theme', root.dataset.theme);
    updateButton();
  }

  document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('themeToggle');
    if (button) button.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
    updateButton();
    new MutationObserver(updateButton).observe(root, {
      attributes: true, attributeFilter: ['lang']
    });
  });

  window.addEventListener('storage', function (event) {
    if (event.key === 'site-theme' || event.key === null) {
      setTheme(preferences.get('site-theme'), false);
    }
  });
})();
