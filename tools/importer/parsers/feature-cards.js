/* eslint-disable */
/* global WebImporter */

/**
 * Parser for feature-cards. Container block, item model: title (text), text (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: nav.mainNav > ul.firstLevel > li.linkTwo  (the "Resource Centers" menu)
 * Each second-level menu group (Medicaid Resources, Medicare Resources) becomes a card
 * listing its third-level links.
 */
export default function parse(element, { document }) {
  // only groups that carry their own link lists (skips single cross-site links)
  const groups = Array.from(element.querySelectorAll(':scope > ul.secondLevel > li.secondLevelNavMenuItem'))
    .filter((group) => group.querySelector(':scope > ul.thirdLevel > li > a'));

  const cells = groups.map((group) => {
    const titleLink = Array.from(group.querySelectorAll(':scope > a')).find((a) => a.textContent.trim());
    const title = titleLink ? titleLink.textContent.replace(/\s+/g, ' ').trim() : '';
    const links = Array.from(group.querySelectorAll(':scope > ul.thirdLevel > li > a'));

    const titleFrag = document.createDocumentFragment();
    if (title) {
      titleFrag.appendChild(document.createComment(' field:title '));
      titleFrag.appendChild(document.createTextNode(title));
    }

    const textFrag = document.createDocumentFragment();
    const ul = document.createElement('ul');
    links.forEach((link) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = link.textContent.replace(/\s+/g, ' ').trim();
      li.appendChild(a);
      ul.appendChild(li);
    });
    if (!links.length && titleLink) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = titleLink.getAttribute('href');
      a.textContent = title;
      li.appendChild(a);
      ul.appendChild(li);
    }
    if (ul.children.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      textFrag.appendChild(ul);
    }

    return [titleFrag, textFrag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'feature-cards', cells });
  element.replaceWith(block);
}
