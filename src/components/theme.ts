export const themeKey = 'portfolio.theme';
export const darkQuery = '(prefers-color-scheme: dark)';

// Apply the saved palette before the first paint, even on a direct project link.
export const initialTheme = `(() => {
  let saved;
  try { saved = localStorage.getItem('${themeKey}'); } catch {}
  document.documentElement.dataset.theme = saved === 'dark' || saved === 'light'
    ? saved : matchMedia('${darkQuery}').matches ? 'dark' : 'light';
})();`;
