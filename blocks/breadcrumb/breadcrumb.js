/**
 * Breadcrumb: a list of links; the last item is the current page.
 * @param {Element} block The breadcrumb block element
 */
export default function decorate(block) {
  const links = [...block.querySelectorAll('a, li')]
    .filter((el) => el.tagName === 'A' || !el.querySelector('a'));
  const items = links.length ? links : [...block.querySelectorAll('p')];

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Breadcrumb');
  const ol = document.createElement('ol');
  items.forEach((item, i) => {
    const li = document.createElement('li');
    const isLast = i === items.length - 1;
    if (item.tagName === 'A' && !isLast) {
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.textContent.trim();
      li.append(a);
    } else {
      const span = document.createElement('span');
      span.textContent = item.textContent.trim();
      if (isLast) span.setAttribute('aria-current', 'page');
      li.append(span);
    }
    ol.append(li);
  });
  nav.append(ol);
  block.replaceChildren(nav);
}
