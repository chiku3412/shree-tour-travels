(() => {
  const nav = document.querySelector('#touriaNav');
  const navToggle = document.querySelector('[data-nav-toggle="#touriaNav"]');
  const panel = document.querySelector('#sideMenuOffcanvas');
  let backdrop;

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('show', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }

  function closePanel() {
    if (!panel) return;
    panel.classList.remove('show');
    panel.setAttribute('aria-hidden', 'true');
    backdrop?.remove();
    backdrop = undefined;
    document.body.classList.remove('overflow-hidden');
  }

  function openPanel() {
    if (!panel) return;
    closePanel();
    backdrop = document.createElement('div');
    backdrop.className = 'panel-backdrop';
    backdrop.addEventListener('click', closePanel);
    document.body.append(backdrop);
    requestAnimationFrame(() => {
      backdrop?.classList.add('show');
      panel.classList.add('show');
    });
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    panel.querySelector('[data-panel-close]')?.focus();
  }

  navToggle?.addEventListener('click', () => setNav(!nav?.classList.contains('show')));
  document.querySelectorAll('[data-panel-toggle="#sideMenuOffcanvas"]').forEach(trigger => {
    trigger.addEventListener('click', openPanel);
    trigger.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPanel();
      }
    });
  });
  document.querySelectorAll('[data-panel-close]').forEach(button => button.addEventListener('click', closePanel));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePanel();
  });
  panel?.setAttribute('aria-hidden', 'true');
})();
