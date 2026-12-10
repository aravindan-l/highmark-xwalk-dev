/* eslint-disable */
/* global WebImporter */

/**
 * Parser for news-cards. Container block, item model: date (text), link (aem-content + linkText).
 * Source: https://providers.highmark.com/wholecare
 * Selector: .newscards .newscards-section
 * Each news story becomes a dated card linking to the article.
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

    const linkFrag = document.createDocumentFragment();
    linkFrag.appendChild(document.createComment(' field:link '));
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = titleEl.textContent.replace(/\s+/g, ' ').trim();
    linkFrag.appendChild(a);

    return [dateFrag, linkFrag];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'news-cards', cells });
  element.replaceWith(block);
}
