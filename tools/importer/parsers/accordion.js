/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion. Container block, item model: summary (text), text (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: nav.mainNav > ul.firstLevel > li.linkThree  (the "Provider Resources" menu)
 * Each Provider Resources category becomes an item listing its links. The sibling
 * "Provider Newsletters" and "Join Our Network" menus are added as further items.
 */
export default function parse(element, { document }) {
  const clean = (text) => text.replace(/\s+/g, ' ').trim();
  const linkList = (anchors) => {
    const ul = document.createElement('ul');
    anchors.forEach((link) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = clean(link.textContent);
      li.appendChild(a);
      ul.appendChild(li);
    });
    return ul;
  };
  const row = (summary, anchors) => {
    const summaryFrag = document.createDocumentFragment();
    summaryFrag.appendChild(document.createComment(' field:summary '));
    summaryFrag.appendChild(document.createTextNode(summary));
    const textFrag = document.createDocumentFragment();
    if (anchors.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      textFrag.appendChild(linkList(anchors));
    }
    return [summaryFrag, textFrag];
  };
  const firstLink = (li) => Array.from(li.querySelectorAll(':scope > a')).find((a) => a.textContent.trim());
  const topLabel = (li) => {
    const span = li.querySelector(':scope > a > span');
    return clean((span || firstLink(li) || li).textContent);
  };

  const cells = [];

  // Provider Resources categories
  Array.from(element.querySelectorAll(':scope > ul.secondLevel > li.secondLevelNavMenuItem')).forEach((group) => {
    const titleLink = firstLink(group);
    if (!titleLink) return;
    const links = Array.from(group.querySelectorAll(':scope > ul.thirdLevel > li > a'));
    cells.push(row(clean(titleLink.textContent), links.length ? links : [titleLink]));
  });

  // Sibling menus: Provider Newsletters, Join Our Network
  const menu = element.parentElement;
  ['li.linkFour', 'li.linkOne'].forEach((selector) => {
    const li = menu ? menu.querySelector(`:scope > ${selector}`) : null;
    if (!li) return;
    const links = Array.from(li.querySelectorAll(':scope > ul.secondLevel > li > a'))
      .filter((a) => a.textContent.trim());
    if (links.length) cells.push(row(topLabel(li), links));
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion', cells });
  element.replaceWith(block);
}
