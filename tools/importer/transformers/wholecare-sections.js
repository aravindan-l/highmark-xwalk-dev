/* eslint-disable */
/* global WebImporter */

/**
 * Sections for the modernized Highmark Wholecare page (wholecare-modern design).
 *
 * beforeTransform: records source links the sections need (join-our-network, newsfeed
 * "view all") on params.wholecare.
 *
 * afterTransform: rebuilds <main> from the parsed block tables in the design's order:
 *   1. hero-feature
 *   2. section-nav (Latest updates / Quick links / Newsfeed)
 *   3. Latest updates      (style light, id updates)      cards-updates
 *   4. Quick links         (style dark,  id quick-links)  cards-links
 *   5. Newsfeed            (id newsfeed)                  cards-articles + "View all news"
 *   6. Join our network    (style band, cta)
 * and asks the import script to add "theme: engen, wholecare-modern" to the page metadata.
 */
const SECTIONS = [
  { block: 'cards-updates', id: 'updates', nav: 'Latest updates', eyebrow: 'Provider notices', heading: 'Latest updates', style: 'light' },
  { block: 'cards-links', id: 'quick-links', nav: 'Quick links', eyebrow: 'Quick links', heading: 'Tools and resources for providers', style: 'dark' },
  { block: 'cards-articles', id: 'newsfeed', nav: 'Newsfeed', eyebrow: 'Provider news', heading: 'Newsfeed' },
];

function absolute(href, base) {
  try { return new URL(href, base).href; } catch (e) { return href; }
}

function capture(element, payload) {
  const { params } = payload;
  const join = element.querySelector('.secondaryBannerContent a.buttonComponent, a#joinournetwork');
  const viewAll = element.querySelector('.newscards a.view-all-button');
  params.wholecare = {
    joinNetwork: join ? join.getAttribute('href') : '/wholecare/join-our-network/getting-started',
    viewAll: viewAll ? viewAll.getAttribute('href').replace(/\.html$/, '') : '/wholecare/provider-newsletters/wholecare-newsfeed',
  };
}

function rebuild(main, payload) {
  const { document, params } = payload;
  const data = params.wholecare || {};
  const base = params.originalURL;
  // Only this page is migrated: keep links to the rest of the source site working.
  main.querySelectorAll('a[href^="/"]').forEach((a) => {
    if (!a.getAttribute('href').startsWith('//')) a.href = absolute(a.getAttribute('href'), base);
  });

  const tables = Array.from(main.querySelectorAll('table'));
  const findBlock = (name) => tables.find((t) => {
    const th = t.querySelector('tr:first-child > th, tr:first-child > td');
    return th && th.textContent.trim().toLowerCase().replace(/[\s_]+/g, '-') === name;
  });
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const wrapped = (wrapTags, child) => {
    const p = el('p');
    let parent = p;
    wrapTags.forEach((tag) => {
      const w = el(tag);
      parent.appendChild(w);
      parent = w;
    });
    parent.appendChild(child);
    return p;
  };
  const anchor = (href, text) => {
    const a = el('a', text);
    a.href = href;
    return a;
  };
  const sectionMeta = (cells) => WebImporter.Blocks.createBlock(document, { name: 'Section Metadata', cells });

  const out = [];
  const present = SECTIONS.filter((s) => findBlock(s.block));

  // 1. hero
  const hero = findBlock('hero-feature');
  if (hero) out.push(hero, el('hr'));

  // 2. section nav
  const navRows = present.map((s) => {
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:link '));
    frag.appendChild(anchor(`#${s.id}`, s.nav));
    return [frag];
  });
  if (navRows.length) {
    out.push(WebImporter.Blocks.createBlock(document, { name: 'section-nav', cells: navRows }), el('hr'));
  }

  // 3-5. content sections
  present.forEach((s) => {
    out.push(wrapped(['em'], document.createTextNode(s.eyebrow)), el('h2', s.heading), findBlock(s.block));
    if (s.block === 'cards-articles' && data.viewAll) {
      out.push(wrapped(['em'], anchor(absolute(data.viewAll, base), 'View all news')));
    }
    const meta = {};
    if (s.style) meta.style = s.style;
    meta.id = s.id;
    out.push(sectionMeta(meta), el('hr'));
  });

  // 6. call to action band
  out.push(el('h2', 'Join our network'));
  out.push(el('p', 'Get credentialed to serve our members.'));
  out.push(wrapped(['strong'], anchor(absolute(data.joinNetwork || '/wholecare/join-our-network/getting-started', base), 'Join our network')));
  out.push(sectionMeta({ style: 'band, cta' }));

  main.replaceChildren(...out);
  // lowercase key: it must match the page model field (md2jcr drops 'Theme')
  params.pageMetadata = { theme: 'engen, wholecare-modern' };
}

export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') capture(element, payload);
  if (hookName === 'afterTransform') rebuild(element, payload);
}
