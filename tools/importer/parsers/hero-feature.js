/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-feature. Simple block, model: image_desktop, image_tablet, image_mobile
 * (grouped in one cell, each with an Alt), text (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: .secondary-banner .secondaryBannerContent
 * Row 1: the desktop photo plus its tablet and mobile crops (from the source <picture> sources).
 * Row 2: eyebrow (italic), heading, intro and a bold "Join our network" link (primary button).
 */
export default function parse(element, { document }) {
  const alt = 'Smiling older couple sitting together at home';
  const picture = element.querySelector('picture');
  const fallback = element.querySelector('picture img, img');
  const sourceFor = (re) => {
    const s = picture ? Array.from(picture.querySelectorAll('source')).find((src) => re.test(src.getAttribute('media') || '')) : null;
    return s ? s.getAttribute('srcset').split(',')[0].trim().split(' ')[0] : '';
  };
  const desktop = sourceFor(/min-width:\s*1025px/) || (fallback ? fallback.getAttribute('src') : '');
  const tablet = sourceFor(/min-width:\s*426px/);
  const mobile = sourceFor(/max-width:\s*425px/);

  const imageFrag = document.createDocumentFragment();
  [['image_desktop', desktop], ['image_tablet', tablet], ['image_mobile', mobile]].forEach(([field, src]) => {
    if (!src) return;
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    imageFrag.appendChild(document.createComment(` field:${field} `));
    imageFrag.appendChild(img);
  });

  const heading = element.querySelector('h1');
  const subheading = element.querySelector('h2, .bannerSubHeadingText');
  const cta = element.querySelector('a.buttonComponent, .buttonGroup a');

  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  const eyebrow = document.createElement('p');
  const em = document.createElement('em');
  em.textContent = 'Provider Resource Center';
  eyebrow.appendChild(em);
  textFrag.appendChild(eyebrow);
  if (heading) {
    const h1 = document.createElement('h1');
    h1.textContent = heading.textContent.replace(/\s+/g, ' ').trim();
    textFrag.appendChild(h1);
  }
  if (subheading) {
    const p = document.createElement('p');
    p.textContent = subheading.textContent.replace(/\s+/g, ' ').trim();
    textFrag.appendChild(p);
  }
  if (cta) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    const a = document.createElement('a');
    a.href = cta.getAttribute('href');
    a.textContent = 'Join our network';
    strong.appendChild(a);
    p.appendChild(strong);
    textFrag.appendChild(p);
  }

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero-feature',
    cells: [[imageFrag], [textFrag]],
  });
  element.replaceWith(block);
}
