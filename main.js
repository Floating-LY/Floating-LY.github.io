(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');
  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    theme.setAttribute('aria-pressed', String(dark));
  }
  syncTheme();
  theme.hidden = false;
  system.addEventListener?.('change', syncTheme);
  theme.addEventListener('click', () => {
    root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    syncTheme();
    try { localStorage.setItem('theme', root.dataset.theme); } catch (_) {}
  });

  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  const compact = matchMedia('(max-width: 960px)');
  const toggleMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.hidden = false;
  root.classList.add('enhanced');
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.bar')) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  compact.addEventListener?.('change', () => toggleMenu(false));

  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(a => document.querySelector(a.hash));
  let previous;
  function highlight() {
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 118) current = i;
    });
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = sections.length - 1;
    if (previous === current) return;
    links[previous]?.removeAttribute('aria-current');
    links[current].setAttribute('aria-current', 'location');
    previous = current;
  }
  window.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('resize', highlight);

  const researchToggle = document.querySelector('#research-toggle');
  if (researchToggle) {
    researchToggle.hidden = false;
    researchToggle.addEventListener('click', () => {
      const expand = researchToggle.getAttribute('aria-expanded') !== 'true';
      researchToggle.setAttribute('aria-expanded', String(expand));
      researchToggle.textContent = expand ? 'Show highlights' : 'Show all papers';
    });
  }

  const filters = document.querySelector('.filters');
  const papers = [...document.querySelectorAll('.pub')];
  const buttons = [...filters.querySelectorAll('button')];
  const count = document.querySelector('#count');
  function apply(filter) {
    let n = 0;
    papers.forEach(paper => {
      paper.hidden = filter !== 'all' && !paper.hasAttribute('data-' + filter);
      if (!paper.hidden) n++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = n === papers.length ? `${n} papers` : `${n} of ${papers.length} papers`;
    highlight();
  }
  buttons.forEach(button => button.addEventListener('click', () => apply(button.dataset.filter)));
  filters.hidden = false;
  apply('all');
  function reveal(hash) {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('.pub[hidden]')) {
      apply('all');
      target.scrollIntoView();
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => reveal(link.hash));
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
})();
