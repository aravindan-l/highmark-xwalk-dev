/* eslint-disable */
/* global WebImporter */

/**
 * Shared fragments for the Highmark Wholecare site: /nav (header) and /footer.
 * beforeTransform (before the parsers change the menus): builds both fragments from the
 * source header menu and footer and pushes them to params.fragments.
 *
 * nav sections: brand (logo) | menu (top items with their second-level links, plus Contact Us)
 *               | tools (Provider Directory button)
 * footer sections: disclaimer | copyright + footer links
 */
function absolute(href, base) {
  try { return new URL(href, base).href; } catch (e) { return href; }
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const { document, params } = payload;
  if (!params || !Array.isArray(params.fragments)) return;
  if (params.fragments.some((f) => f.path === '/nav' || f.path === '/footer')) return;
  const base = params.originalURL;
  const clean = (text) => text.replace(/\s+/g, ' ').trim();
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const anchor = (href, text) => {
    const a = el('a', text);
    a.href = absolute(href, base);
    return a;
  };
  const byText = (re) => Array.from(element.querySelectorAll('a[href]')).find((a) => re.test(clean(a.textContent)));

  // ---------- nav ----------
  const nav = el('div');
  const logo = element.querySelector('#logoHeader img.logoImage, img.logoImage');
  const brand = el('p');
  const brandLink = anchor('/wholecare', '');
  if (logo) {
    const img = el('img');
    img.src = absolute(logo.getAttribute('src'), base);
    img.alt = 'Highmark Wholecare';
    brandLink.appendChild(img);
  } else {
    brandLink.textContent = 'Highmark Wholecare';
  }
  brand.appendChild(brandLink);
  nav.append(brand, el('hr'));

  const menu = element.querySelector('nav.mainNav > ul.firstLevel') || element.querySelector('ul.firstLevel');
  const menuList = el('ul');
  if (menu) {
    Array.from(menu.querySelectorAll(':scope > li')).forEach((top) => {
      const label = top.querySelector(':scope > a > span') || top.querySelector(':scope > a');
      if (!label) return;
      const li = el('li');
      li.appendChild(el('p', clean(label.textContent)));
      const sub = el('ul');
      Array.from(top.querySelectorAll(':scope > ul.secondLevel > li')).forEach((item) => {
        const link = Array.from(item.querySelectorAll(':scope > a')).find((a) => clean(a.textContent));
        if (!link) return;
        const subLi = el('li');
        subLi.appendChild(anchor(link.getAttribute('href'), clean(link.textContent)));
        sub.appendChild(subLi);
      });
      if (sub.children.length) li.appendChild(sub);
      menuList.appendChild(li);
    });
  }
  const contact = byText(/^Contact Us$/i);
  if (contact) {
    const li = el('li');
    li.appendChild(anchor(contact.getAttribute('href'), 'Contact Us'));
    menuList.appendChild(li);
  }
  nav.append(menuList, el('hr'));

  const directory = byText(/^Provider Directory$/i);
  if (directory) {
    const p = el('p');
    p.appendChild(anchor(directory.getAttribute('href'), 'Provider Directory'));
    nav.appendChild(p);
  }

  // ---------- footer ----------
  const footer = el('div');
  const disclaimer = element.querySelector('.footer-disclaimer .footer-cmp-text p, .footer-disclaimer p');
  if (disclaimer) {
    footer.appendChild(el('p', clean(disclaimer.textContent)));
    footer.appendChild(el('hr'));
  }
  footer.appendChild(el('p', `© ${new Date().getFullYear()} Highmark Wholecare. All rights reserved.`));
  const links = el('ul');
  const seen = new Set();
  Array.from(element.querySelectorAll('.footerList.desktop li a, .footerList li a')).forEach((a) => {
    const text = clean(a.textContent);
    if (!text || seen.has(text)) return;
    seen.add(text);
    const li = el('li');
    li.appendChild(anchor(a.getAttribute('href'), text));
    links.appendChild(li);
  });
  if (links.children.length) footer.appendChild(links);

  params.fragments.push({ element: nav, path: '/nav' }, { element: footer, path: '/footer' });
}
