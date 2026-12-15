/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-updates. Container block, item model: text (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: #notificationBlockContent
 * Each announcement slide becomes a notice card: a heading linking to the notice, then
 * its description (inline links and bold text kept).
 */
export default function parse(element, { document }) {
  const clean = (text) => text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
  const slides = Array.from(element.querySelectorAll('.notification-region'));

  const cells = slides.map((slide) => {
    const titleLink = slide.querySelector('.notification-title, a.h2');
    const desc = slide.querySelector('.notification-desc');
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:text '));

    const h3 = document.createElement('h3');
    if (titleLink && titleLink.getAttribute('href')) {
      const a = document.createElement('a');
      a.href = titleLink.getAttribute('href');
      a.textContent = clean(titleLink.textContent).trim();
      h3.appendChild(a);
    } else if (titleLink) {
      h3.textContent = clean(titleLink.textContent).trim();
    }
    frag.appendChild(h3);

    if (desc) {
      Array.from(desc.querySelectorAll('p')).forEach((srcP) => {
        const p = document.createElement('p');
        Array.from(srcP.childNodes).forEach((node) => {
          if (node.nodeName === 'A') {
            const a = document.createElement('a');
            a.href = node.getAttribute('href');
            a.textContent = clean(node.textContent).trim();
            p.appendChild(a);
          } else if ((node.nodeName === 'B' || node.nodeName === 'STRONG') && node.textContent.trim()) {
            const strong = document.createElement('strong');
            strong.textContent = clean(node.textContent).trim();
            p.appendChild(strong);
          } else {
            p.appendChild(document.createTextNode(clean(node.textContent)));
          }
        });
        p.innerHTML = p.innerHTML.replace(/\s{2,}/g, ' ').trim();
        if (p.textContent.trim()) frag.appendChild(p);
      });
    }
    return [frag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-updates', cells });
  element.replaceWith(block);
}
