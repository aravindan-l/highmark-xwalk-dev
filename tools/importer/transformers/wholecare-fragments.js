/* eslint-disable */
/* global WebImporter */

/**
 * Shared fragments for the Highmark Wholecare site: /nav (header) and /footer, in the
 * shape the header and footer blocks read (wholecare-modern design).
 * beforeTransform (before the parsers change the menus): builds both from the source
 * header and footer and pushes them to params.fragments.
 *
 * nav sections, in order:
 *   utility  - Provider Directory, For Members
 *   brand    - logo image, then the link it goes to (AEM keeps no images inside links)
 *   tools    - Careers, Join Our Mailing List, Contact Us, each led by an :icon: token
 *              (icons ship with the code in /icons; AEM keeps no images in lists)
 *   sections - the 3-level menu (top item, its groups, their links)
 *   region   - "Region" + All
 *   search   - placeholder text + search results link
 *   announcement - CPT search notice led by :chat-question:, then :close-white:
 * footer sections: logo | three titled link lists | disclaimer
 * Logos are PNGs from /images (SVGs from the DAM fail Edge Delivery's image checks).
 * The header block turns tokens into icons and pairs the logo with its link.
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const { document, params } = payload;
  if (!params || !Array.isArray(params.fragments)) return;
  if (params.fragments.some((f) => f.path === '/nav' || f.path === '/footer')) return;
  const base = params.originalURL;
  const abs = (href) => { try { return new URL(href, base).href; } catch (e) { return href; } };
  const clean = (text) => text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const anchor = (href, text) => {
    const a = el('a', text);
    a.href = abs(href);
    return a;
  };
  const image = (src, alt) => {
    const img = el('img');
    img.src = src;
    img.alt = alt || '';
    // project images (/icons/..., /images/...) must keep their site-relative path; the import script
    // restores it after image URLs are made absolute against the source site
    if (src.startsWith('/icons/') || src.startsWith('/images/')) img.setAttribute('data-local-src', src);
    return img;
  };
  // appends one fragment section; <hr> separates sections in the generated document
  const addSection = (container, ...children) => {
    const nodes = children.filter(Boolean);
    if (!nodes.length) return;
    if (container.childNodes.length) container.appendChild(el('hr'));
    nodes.forEach((c) => container.appendChild(c));
  };
  const list = (items) => {
    const ul = el('ul');
    items.forEach((item) => {
      const li = el('li');
      li.appendChild(item);
      ul.appendChild(li);
    });
    return ul;
  };
  const findLink = (re, withImg) => Array.from(element.querySelectorAll('a[href]'))
    .find((a) => re.test(clean(a.textContent)) && (!withImg || a.parentElement.querySelector('img.headerItemImage')));

  // ---------- nav ----------
  const nav = el('div');

  const utility = ['Provider Directory', 'For Members']
    .map((label) => findLink(new RegExp(`^${label}$`, 'i')))
    .filter(Boolean)
    .map((a) => anchor(a.getAttribute('href'), clean(a.textContent)));
  addSection(nav, list(utility));

  const logoP = el('p');
  logoP.appendChild(image('/images/wholecare-logo.png', 'Highmark Wholecare'));
  const brandP = el('p');
  brandP.appendChild(anchor('/wholecare', 'Highmark Wholecare'));
  addSection(nav, logoP, brandP);

  const TOOL_ICONS = { Careers: 'careers', 'Join Our Mailing List': 'mail', 'Contact Us': 'help' };
  const tools = Object.entries(TOOL_ICONS).map(([label, icon]) => {
    const a = findLink(new RegExp(`^${label}$`, 'i'), true) || findLink(new RegExp(`^${label}$`, 'i'));
    if (!a) return null;
    return anchor(a.getAttribute('href'), `:${icon}: ${clean(a.textContent)}`);
  }).filter(Boolean);
  addSection(nav, list(tools));

  const menu = element.querySelector('nav.mainNav > ul.firstLevel') || element.querySelector('ul.firstLevel');
  const menuList = el('ul');
  if (menu) {
    Array.from(menu.querySelectorAll(':scope > li')).forEach((top) => {
      const topLink = Array.from(top.querySelectorAll(':scope > a')).find((a) => clean(a.textContent));
      if (!topLink) return;
      const li = el('li');
      const p = el('p');
      p.appendChild(anchor(topLink.getAttribute('href'), clean(topLink.textContent)));
      li.appendChild(p);
      const groups = el('ul');
      Array.from(top.querySelectorAll(':scope > ul.secondLevel > li')).forEach((group) => {
        const groupLink = Array.from(group.querySelectorAll(':scope > a')).find((a) => clean(a.textContent));
        if (!groupLink) return;
        const groupLi = el('li');
        const children = Array.from(group.querySelectorAll(':scope > ul.thirdLevel > li > a')).filter((a) => clean(a.textContent));
        if (children.length) {
          const gp = el('p');
          gp.appendChild(anchor(groupLink.getAttribute('href'), clean(groupLink.textContent)));
          groupLi.appendChild(gp);
          groupLi.appendChild(list(children.map((a) => anchor(a.getAttribute('href'), clean(a.textContent)))));
        } else {
          groupLi.appendChild(anchor(groupLink.getAttribute('href'), clean(groupLink.textContent)));
        }
        groups.appendChild(groupLi);
      });
      if (groups.children.length) li.appendChild(groups);
      menuList.appendChild(li);
    });
  }
  addSection(nav, menuList);

  addSection(nav, el('p', 'Region'), list([anchor('/wholecare', 'All')]));

  const searchInput = Array.from(element.querySelectorAll('input')).find((i) => /keyword/i.test(i.getAttribute('placeholder') || ''));
  const searchP = el('p');
  searchP.appendChild(anchor('/wholecare/search-results', 'Search'));
  addSection(nav, el('p', searchInput ? searchInput.getAttribute('placeholder') : 'Search Keyword or Code'), searchP);

  const toast = element.querySelector('.toast-message .toast-info p, .toast-message p');
  if (toast) {
    addSection(nav, el('p', `:chat-question: ${clean(toast.textContent)}`), el('p', ':close-white:'));
  }

  // ---------- footer ----------
  const footer = el('div');
  const footerLogo = el('p');
  footerLogo.appendChild(image('/images/wholecare-logo-white.png', 'Highmark Wholecare'));
  addSection(footer, footerLogo);
  const columns = [];
  Array.from(element.querySelectorAll('.footerList.desktop')).forEach((col) => {
    const title = col.querySelector('.footerColumnTitle, p');
    const links = Array.from(col.querySelectorAll('li a')).filter((a) => clean(a.textContent));
    if (!title || !links.length) return;
    columns.push(el('h3', clean(title.textContent)));
    columns.push(list(links.map((a) => anchor(a.getAttribute('href'), clean(a.textContent)))));
  });
  addSection(footer, ...columns);
  const disclaimer = element.querySelector('.footer-disclaimer .footer-cmp-text p, .footer-disclaimer p');
  if (disclaimer) addSection(footer, el('p', clean(disclaimer.textContent)));

  params.fragments.push({ element: nav, path: '/nav' }, { element: footer, path: '/footer' });
}
