const slug = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Finds the element a hash link points at: an element with that id,
 * otherwise the section heading whose text slug matches.
 */
function findTarget(hash) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return null;
  const byId = document.getElementById(id);
  if (byId) return byId;
  const heading = [...document.querySelectorAll('main h2')].find((h) => slug(h.textContent) === id);
  if (heading) heading.id = id;
  return heading || null;
}

/**
 * Section nav: sticky in-page tab bar linking to sections of the page.
 * @param {Element} block The section-nav block element
 */
export default function decorate(block) {
  const links = [...block.querySelectorAll('a[href]')];
  const ul = document.createElement('ul');
  links.forEach((link) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = link.textContent.trim();
    li.append(a);
    ul.append(li);
  });
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'On this page');
  nav.append(ul);
  block.replaceChildren(nav);
  block.closest('.section')?.classList.add('section-nav-sticky');

  const items = [...ul.querySelectorAll('a')];
  const setActive = (active) => items.forEach((a) => {
    if (a === active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  if (items[0]) setActive(items[0]);

  items.forEach((a) => {
    a.addEventListener('click', (e) => {
      const hash = a.getAttribute('href');
      if (!hash.startsWith('#')) return;
      e.preventDefault();
      setActive(a);
      if (hash === '#top' || hash === '#overview') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        findTarget(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', hash);
    });
  });

  // highlight the tab of the section in view once the page sections have loaded
  const observe = () => {
    const targets = items
      .map((a) => ({ a, el: findTarget(a.getAttribute('href'))?.closest('.section') }))
      .filter((t) => t.el);
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = targets.find((t) => t.el === entry.target);
          if (match) setActive(match.a);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => observer.observe(t.el));
  };
  if (document.readyState === 'complete') observe();
  else window.addEventListener('load', observe, { once: true });
}
