/* eslint-disable */
/* global WebImporter */

/**
 * Parser for quick-links. Container block, item model: icon (text), link (aem-content + linkText).
 * Source: https://providers.highmark.com/wholecare
 * Selector: #quickLinksMenuContainer
 * Each source quick link (material icon name + label) becomes one tile.
 */
export default function parse(element, { document }) {
  const links = Array.from(element.querySelectorAll('.quickLinkMenuItem > a, .quickLinkMenuItem a'))
    .filter((a, i, all) => all.indexOf(a) === i);

  const cells = links.map((link) => {
    const iconEl = link.querySelector('.quickLinkMaterialIcon, .material-icons-outlined, .material-icons');
    const labelEl = link.querySelector('.quickLinkMenuItemName');
    const iconName = iconEl ? iconEl.textContent.trim() : '';
    const label = (labelEl ? labelEl.textContent : link.textContent.replace(iconName, '')).replace(/\s+/g, ' ').trim();

    const iconFrag = document.createDocumentFragment();
    if (iconName) {
      iconFrag.appendChild(document.createComment(' field:icon '));
      iconFrag.appendChild(document.createTextNode(iconName));
    }

    const linkFrag = document.createDocumentFragment();
    linkFrag.appendChild(document.createComment(' field:link '));
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = label;
    linkFrag.appendChild(a);

    return [iconFrag, linkFrag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'quick-links', cells });
  element.replaceWith(block);
}
