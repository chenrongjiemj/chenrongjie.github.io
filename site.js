
(() => {
  const root = document.documentElement, language = document.querySelector('#language'), theme = document.querySelector('#theme');
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };
  let lang = read('rjc-lang') === 'zh' ? 'zh' : 'en';
  const savedTheme = read('rjc-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
  function refreshThemeLabel() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches;
    theme.textContent = lang === 'zh' ? (dark ? '浅色' : '深色') : (dark ? 'Light' : 'Dark');
  }
  function refreshLanguage() {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en],[data-zh]').forEach(node => { node.hidden = !node.hasAttribute('data-' + lang); });
    language.textContent = lang === 'en' ? '中文' : 'English';
    language.lang = lang === 'en' ? 'zh-CN' : 'en';
    document.querySelector('nav').setAttribute('aria-label', lang === 'zh' ? '页面导航' : 'Sections');
    refreshThemeLabel();
  }
  language.addEventListener('click', () => { lang = lang === 'en' ? 'zh' : 'en'; write('rjc-lang', lang); refreshLanguage(); });
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches;
    root.dataset.theme = dark ? 'light' : 'dark'; write('rjc-theme', root.dataset.theme); refreshThemeLabel();
  });
  if (preference.addEventListener) preference.addEventListener('change', refreshThemeLabel);
  refreshLanguage(); document.querySelector('#controls').hidden = false;
})();
