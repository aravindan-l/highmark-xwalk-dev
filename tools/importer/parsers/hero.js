/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero. Base: hero (model: image, imageAlt, text).
 * Source: https://providers.highmark.com/wholecare
 * Selector: .secondary-banner .secondaryBannerContent
 * Rebuilt for the modernized dark hero: badge, heading (last phrase highlighted),
 * intro line, primary "Join our network" button and a provider directory button.
 */
export default function parse(element, { document, params }) {
  const img = element.querySelector('picture img.desktopImage, picture img, img');
  const heading = element.querySelector('h1');
  const subheading = element.querySelector('h2, .bannerSubHeadingText');
  const cta = element.querySelector('a.buttonComponent, .buttonGroup a');
  const directory = params?.wholecare?.providerDirectory;

  // Row 1: image
  const imageFrag = document.createDocumentFragment();
  if (img) {
    const image = document.createElement('img');
    image.src = img.getAttribute('src') || img.src;
    image.alt = 'Smiling older couple sitting together at home';
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(image);
  }

  // Row 2: text
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));

  const badge = document.createElement('p');
  badge.textContent = 'For Medicaid & Medicare providers';
  textFrag.appendChild(badge);

  if (heading) {
    const h1 = document.createElement('h1');
    const text = heading.textContent.replace(/\s+/g, ' ').trim();
    const highlight = 'Provider Resource Center';
    const at = text.lastIndexOf(highlight);
    if (at > 0) {
      h1.append(text.slice(0, at));
      const em = document.createElement('em');
      em.textContent = highlight;
      h1.append(em);
      if (text.slice(at + highlight.length)) h1.append(text.slice(at + highlight.length));
    } else {
      h1.textContent = text;
    }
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

  if (directory) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = directory;
    a.textContent = 'Find a provider';
    p.appendChild(a);
    textFrag.appendChild(p);
  }

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero',
    cells: [[imageFrag], [textFrag]],
  });
  element.replaceWith(block);
}
