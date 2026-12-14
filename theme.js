// Only the color scheme is interactive. Downloads are native HTML links.
(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('.themes button[data-mode]');
  function show(mode) {
    root.dataset.theme = mode === 'light' ? 'light' : 'dark';
    for (const el of buttons) {
      el.setAttribute('aria-pressed', String(el.dataset.mode === root.dataset.theme));
    }
  }
  show(root.dataset.theme);
  for (const el of buttons) {
    el.addEventListener('click', () => {
      show(el.dataset.mode);
      try { localStorage.setItem('linghang.theme', root.dataset.theme); } catch {}
    });
  }
  window.addEventListener('storage', e => {
    if (e.key === 'linghang.theme') show(e.newValue);
  });
})();
