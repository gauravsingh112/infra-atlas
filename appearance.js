(() => {
  'use strict';
  const themes = ['iris', 'sand', 'forest', 'ocean'];
  const root = document.documentElement;
  if (!themes.includes(root.dataset.appearance)) root.dataset.appearance = 'iris';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let changing = false;
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-appearance-toggle]');
    if (!button || changing) return;
    changing = true;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    root.style.setProperty('--appearance-x', x + 'px');
    root.style.setProperty('--appearance-y', y + 'px');
    const apply = () => {
      root.dataset.appearance = themes[(themes.indexOf(root.dataset.appearance) + 1) % themes.length];
      try { localStorage.setItem('infra-atlas-appearance', root.dataset.appearance); } catch (_) {}
    };
    try {
      if (!reducedMotion.matches && document.startViewTransition) {
        const transition = document.startViewTransition(apply);
        await transition.finished;
      } else {
        apply();
        if (!reducedMotion.matches) {
          const ripple = document.createElement('span');
          ripple.className = 'appearance-ripple';
          ripple.setAttribute('aria-hidden', 'true');
          ripple.style.left = x + 'px';
          ripple.style.top = y + 'px';
          document.body.append(ripple);
          await new Promise(resolve => setTimeout(resolve, 550));
          ripple.remove();
        }
      }
    } catch (_) {
      if (!themes.includes(root.dataset.appearance)) root.dataset.appearance = 'iris';
    } finally { changing = false; }
  });
})();
