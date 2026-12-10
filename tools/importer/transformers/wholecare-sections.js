/* eslint-disable */
/* global WebImporter */

/**
 * Sections for the modernized Highmark Wholecare page.
 *
 * beforeTransform: records source links the parsers and sections need (provider directory,
 * join-our-network, newsfeed "view all") on params.wholecare.
 *
 * afterTransform: the new design orders content differently from the source page, so this
 * rebuilds <main> from the parsed block tables in the design's order, adding each section's
 * intro (eyebrow, heading, intro line), the breadcrumb, the in-page section nav, the closing
 * call to action and the section metadata (styles).
 */
const slug = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const INTROS = {
  'quick-links': {
    nav: 'Quick links',
    eyebrow: 'Quick links',
    heading: 'Provider tools at your fingertips',
    text: 'Jump straight to the manuals, policy searches and payment policies you use most.',
    style: 'light, centered',
  },
  'feature-tabs': {
    nav: 'Updates',
    eyebrow: 'Important updates',
    heading: 'What’s changing for providers in 2027',
    text: 'Key dates, requirements and new services that affect how you care for Wholecare members.',
  },
  'feature-cards': {
    nav: 'Resource centers',
    eyebrow: 'Resource centers',
    heading: 'Medicaid and Medicare resources, all in one place',
    text: 'Forms, guidelines, policies and provider manuals for both of our plans.',
    style: 'dark',
  },
  'news-cards': {
    nav: 'Newsfeed',
    eyebrow: 'Newsfeed',
    heading: 'Latest news for Wholecare providers',
    text: 'Policy updates, programs and billing guidance from the Highmark Wholecare team.',
  },
  accordion: {
    nav: 'Provider resources',
    eyebrow: 'Provider resources',
    heading: 'Tools and guidance for your practice',
    text: 'Clinical guidelines, compliance, programs, training, administrative tools and newsletters.',
    style: 'light, split',
  },
};
const ORDER = ['quick-links', 'feature-tabs', 'feature-cards', 'news-cards', 'accordion'];

function absolute(href, base) {
  try { return new URL(href, base).href; } catch (e) { return href; }
}

function capture(element, payload) {
  const { params } = payload;
  const base = params.originalURL;
  const byText = (re) => Array.from(element.querySelectorAll('a[href]')).find((a) => re.test(a.textContent.trim()));
  const directory = byText(/^Provider Directory$/i);
  const join = element.querySelector('.secondaryBannerContent a.buttonComponent, a#joinournetwork');
  const viewAll = element.querySelector('.newscards a.view-all-button');
  params.wholecare = {
    providerDirectory: directory ? absolute(directory.getAttribute('href'), base) : '',
    joinNetwork: join ? join.getAttribute('href') : '/wholecare/join-our-network/getting-started',
    viewAll: viewAll ? viewAll.getAttribute('href') : '',
  };
}

function rebuild(main, payload) {
  const { document, params } = payload;
  const data = params.wholecare || {};
  // Only this page is migrated: keep links to the rest of the source site working.
  main.querySelectorAll('a[href^="/"]').forEach((a) => {
    if (!a.getAttribute('href').startsWith('//')) a.href = absolute(a.getAttribute('href'), params.originalURL);
  });
  if (data.viewAll) data.viewAll = absolute(data.viewAll, params.originalURL);
  if (data.joinNetwork) data.joinNetwork = absolute(data.joinNetwork, params.originalURL);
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
  const link = (href, text, wrap) => {
    const p = el('p');
    const a = el('a', text);
    a.href = href;
    if (wrap) {
      const w = el(wrap);
      w.appendChild(a);
      p.appendChild(w);
    } else {
      p.appendChild(a);
    }
    return p;
  };
  const sectionMeta = (style) => WebImporter.Blocks.createBlock(document, {
    name: 'Section Metadata',
    cells: { style },
  });

  const out = [];
  const endSection = (style) => {
    if (style) out.push(sectionMeta(style));
    out.push(el('hr'));
  };

  // 1. Breadcrumb + hero
  const breadcrumbFrag = document.createDocumentFragment();
  breadcrumbFrag.appendChild(document.createComment(' field:text '));
  const crumbs = el('ul');
  const home = el('li');
  const homeLink = el('a', 'Providers');
  homeLink.href = 'https://providers.highmark.com/';
  home.appendChild(homeLink);
  crumbs.append(home, el('li', 'Highmark Wholecare'));
  breadcrumbFrag.appendChild(crumbs);
  out.push(WebImporter.Blocks.createBlock(document, { name: 'breadcrumb', cells: [[breadcrumbFrag]] }));
  const hero = findBlock('hero');
  if (hero) out.push(hero);
  endSection('flush');

  // 2. In-page section nav
  const present = ORDER.filter((name) => findBlock(name));
  const navFrag = document.createDocumentFragment();
  navFrag.appendChild(document.createComment(' field:text '));
  const navList = el('ul');
  const overview = el('li');
  const overviewLink = el('a', 'Overview');
  overviewLink.href = '#overview';
  overview.appendChild(overviewLink);
  navList.appendChild(overview);
  present.forEach((name) => {
    const li = el('li');
    const a = el('a', INTROS[name].nav);
    a.href = `#${slug(INTROS[name].heading)}`;
    li.appendChild(a);
    navList.appendChild(li);
  });
  navFrag.appendChild(navList);
  out.push(WebImporter.Blocks.createBlock(document, { name: 'section-nav', cells: [[navFrag]] }));
  endSection();

  // 3-7. Content sections in design order
  present.forEach((name) => {
    const intro = INTROS[name];
    out.push(el('p', intro.eyebrow), el('h2', intro.heading));
    if (intro.text) out.push(el('p', intro.text));
    out.push(findBlock(name));
    if (name === 'news-cards' && data.viewAll) out.push(link(data.viewAll, 'View all news'));
    endSection(intro.style);
  });

  // 8. Call to action
  out.push(el('h2', 'Ready to join the Highmark Wholecare network?'));
  out.push(el('p', 'Join our network - get credentialed to serve our members.'));
  out.push(link(data.joinNetwork || '/wholecare/join-our-network/getting-started', 'Join our network', 'em'));
  out.push(sectionMeta('cta'));

  main.replaceChildren(...out);
}

export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') capture(element, payload);
  if (hookName === 'afterTransform') rebuild(element, payload);
}
