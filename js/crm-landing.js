(() => {
  const consentDescription = document.getElementById('cookie-consent-description');
  if (consentDescription) {
    consentDescription.textContent = 'Яндекс Метрика использует cookie для статистики посещений. Сбор данных можно отключить.';
  }

  const menu = document.querySelector('.header__nav');
  const toggle = document.querySelector('.header__burger');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));

  document.querySelectorAll('[data-goal]').forEach(link => link.addEventListener('click', () => {
    if (window.__bazaMetrikaEnabled && typeof window.ym === 'function') {
      window.ym(window.AI_LANDING_METRIKA_ID, 'reachGoal', link.dataset.goal);
    }
  }));
})();
