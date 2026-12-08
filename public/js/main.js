'use strict';

// Menu mobile : sans JavaScript, la liste de liens reste visible sous l'en-tête.
function initNav() {
  const btn = document.getElementById('burger-btn');
  const nav = document.getElementById('nav-mobile');
  if (!btn || !nav) return;

  nav.hidden = true;

  const toggle = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    nav.hidden = !open;
  };

  btn.addEventListener('click', () => toggle(btn.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      toggle(false);
      btn.focus();
    }
  });
}

document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', initNav);
