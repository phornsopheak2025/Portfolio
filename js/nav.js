// Navbar: highlight the section in view, accessible mobile menu
(function () {
  const ids = ['home', 'about', 'skills', 'works', 'experience', 'contact'];
  const links = document.querySelectorAll('#navbar a[href^="#"]');
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const header = document.getElementById('navbar');

  function setActive(id) {
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id && !a.matches('.brand-link');
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function spy() {
    const y = window.scrollY + 120;
    let current = ids[0];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + window.scrollY <= y) current = id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact';
    setActive(current);
  }
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('load', spy);
  spy();

  if (btn && menu) {
    btn.setAttribute('aria-controls', 'mobile-menu');
    const sync = () => btn.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
    sync();
    btn.addEventListener('click', () => setTimeout(sync, 0));
    const close = () => { if (!menu.classList.contains('hidden')) btn.click(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) close(); });
    window.matchMedia('(min-width:1024px)').addEventListener('change', (e) => { if (e.matches) close(); });
  }
})();
