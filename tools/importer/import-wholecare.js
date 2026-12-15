/* eslint-disable */
/* global WebImporter */

import heroFeatureParser from './parsers/hero-feature.js';
import cardsUpdatesParser from './parsers/cards-updates.js';
import cardsLinksParser from './parsers/cards-links.js';
import cardsArticlesParser from './parsers/cards-articles.js';
import cleanupTransformer from './transformers/wholecare-cleanup.js';
import sectionsTransformer from './transformers/wholecare-sections.js';
import fragmentsTransformer from './transformers/wholecare-fragments.js';

const PAGE_TEMPLATE = {
  "name": "wholecare",
  "urls": [
    "https://providers.highmark.com/wholecare"
  ],
  "representativeUrl": "https://providers.highmark.com/wholecare",
  "description": "Highmark Wholecare provider resource center landing page, rebuilt in the wholecare-modern design (navy hero, in-page tabs, update cards, quick-link tiles, newsfeed cards, CTA band).",
  "urlPattern": "/*",
  "blocks": [
    {
      "name": "hero-feature",
      "instances": [
        ".secondary-banner .secondaryBannerContent"
      ]
    },
    {
      "name": "cards-updates",
      "instances": [
        "#notificationBlockContent"
      ]
    },
    {
      "name": "cards-links",
      "instances": [
        "#quickLinksMenuContainer"
      ]
    },
    {
      "name": "cards-articles",
      "instances": [
        ".newscards .newscards-section"
      ]
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "hero",
      "selector": [
        ".secondary-banner"
      ],
      "style": null,
      "blocks": [
        "hero-feature"
      ],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "section-nav",
      "selector": [],
      "style": null,
      "blocks": [
        "section-nav"
      ],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "updates",
      "selector": [
        ".notificationBlockContent"
      ],
      "style": "light",
      "blocks": [
        "cards-updates"
      ],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "quick-links",
      "selector": [
        ".quick-links-menu"
      ],
      "style": "dark",
      "blocks": [
        "cards-links"
      ],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "newsfeed",
      "selector": [
        ".newscards"
      ],
      "style": null,
      "blocks": [
        "cards-articles"
      ],
      "defaultContent": [
        ".view-all-button"
      ]
    },
    {
      "id": "s6",
      "name": "cta",
      "selector": [],
      "style": "band, cta",
      "blocks": [],
      "defaultContent": []
    }
  ]
};

const parsers = {
  'hero-feature': heroFeatureParser,
  'cards-updates': cardsUpdatesParser,
  'cards-links': cardsLinksParser,
  'cards-articles': cardsArticlesParser,
};
// Late transformers change the DOM (section rebuild, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [fragmentsTransformer];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    // page-level metadata the template adds (e.g. Theme), as extra rows of the metadata table
    const extraMetadata = params.pageMetadata || {};
    const metadataTable = [...main.querySelectorAll('table')].pop();
    if (metadataTable && Object.keys(extraMetadata).length) {
      Object.entries(extraMetadata).forEach(([key, value]) => {
        const row = document.createElement('tr');
        const k = document.createElement('td');
        k.textContent = key;
        const v = document.createElement('td');
        v.textContent = value;
        row.append(k, v);
        (metadataTable.querySelector('tbody') || metadataTable).append(row);
      });
    }
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      // project icons stay site-relative (see wholecare-fragments.js)
      element.querySelectorAll('img[data-local-src]').forEach((img) => {
        img.setAttribute('src', img.getAttribute('data-local-src'));
        img.removeAttribute('data-local-src');
      });
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
