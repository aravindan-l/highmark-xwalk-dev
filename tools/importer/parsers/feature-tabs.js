/* eslint-disable */
/* global WebImporter */

/**
 * Parser for feature-tabs. Container block, item model: title (text), content (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: #notificationBlockContent
 * Each announcement slide becomes a tab: the title is the tab label, the panel holds
 * the title as a heading, the description and a "Learn more" link.
 */
export default function parse(element, { document }) {
  const slides = Array.from(element.querySelectorAll('.notification-region'));

  const cells = slides.map((slide) => {
    const titleLink = slide.querySelector('.notification-title, a.h2');
    const desc = slide.querySelector('.notification-desc');
    const title = titleLink ? titleLink.textContent.replace(/\s+/g, ' ').trim() : '';

    const titleFrag = document.createDocumentFragment();
    if (title) {
      titleFrag.appendChild(document.createComment(' field:title '));
      titleFrag.appendChild(document.createTextNode(title));
    }

    const contentFrag = document.createDocumentFragment();
    contentFrag.appendChild(document.createComment(' field:content '));
    const h3 = document.createElement('h3');
    h3.textContent = title;
    contentFrag.appendChild(h3);

    if (desc) {
      Array.from(desc.querySelectorAll('p')).forEach((srcP) => {
        const p = document.createElement('p');
        Array.from(srcP.childNodes).forEach((node) => {
          if (node.nodeType === 3) {
            p.appendChild(document.createTextNode(node.textContent.replace(/ /g, ' ')));
          } else if (node.nodeName === 'A') {
            const a = document.createElement('a');
            a.href = node.getAttribute('href');
            a.textContent = node.textContent.replace(/\s+/g, ' ').trim();
            p.appendChild(a);
          } else if (node.nodeName === 'B' || node.nodeName === 'STRONG') {
            const text = node.textContent.replace(/ /g, ' ');
            if (text.trim()) {
              const strong = document.createElement('strong');
              strong.textContent = text.trim();
              p.appendChild(document.createTextNode(text.startsWith(' ') ? ' ' : ''));
              p.appendChild(strong);
              p.appendChild(document.createTextNode(/\s$/.test(text) ? ' ' : ''));
            } else {
              p.appendChild(document.createTextNode(' '));
            }
          } else {
            p.appendChild(document.createTextNode(node.textContent.replace(/ /g, ' ')));
          }
        });
        p.innerHTML = p.innerHTML.replace(/\s{2,}/g, ' ').trim();
        if (p.textContent.trim()) contentFrag.appendChild(p);
      });
    }

    if (titleLink && titleLink.getAttribute('href')) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = titleLink.getAttribute('href');
      a.textContent = 'Learn more';
      p.appendChild(a);
      contentFrag.appendChild(p);
    }

    return [titleFrag, contentFrag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'feature-tabs', cells });
  element.replaceWith(block);
}
