(() => {
  'use strict';
  const metrikaId = 112287829;
  document.querySelectorAll('[data-goal]').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.__bazaMetrikaEnabled && typeof window.ym === 'function') {
        window.ym(metrikaId, 'reachGoal', link.dataset.goal);
      }
    });
  });

  const menu = document.querySelector('.mobile-nav');
  if (menu) {
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') menu.open = false;
    });
  }
})();
