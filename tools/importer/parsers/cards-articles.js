/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-articles. Container block, item model: date (text), text (richtext).
 * Source: https://providers.highmark.com/wholecare
 * Selector: .newscards .newscards-section
 * Each news story becomes an article card: its date, then a heading linking to the article.
 */
export default function parse(element, { document }) {
  const stories = Array.from(element.querySelectorAll('.newsStory'))
    .filter((story) => story.querySelector('a.headerNewsStory, a[href]'));

  const cells = stories.map((story) => {
    const link = story.querySelector('a.headerNewsStory, a[href]');
    const titleEl = link.querySelector('.link-text') || link;
    const dateEl = story.querySelector('.date');

    const dateFrag = document.createDocumentFragment();
    const date = dateEl ? dateEl.textContent.replace(/\s+/g, ' ').trim() : '';
    if (date) {
      dateFrag.appendChild(document.createComment(' field:date '));
      dateFrag.appendChild(document.createTextNode(date));
    }
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(' field:text '));
    const h3 = document.createElement('h3');
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = titleEl.textContent.replace(/\s+/g, ' ').trim();
    h3.appendChild(a);
    textFrag.appendChild(h3);
    return [dateFrag, textFrag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-articles', cells });
  element.replaceWith(block);
}
