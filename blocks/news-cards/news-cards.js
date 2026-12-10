import createIcon from '../../scripts/icons.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * News cards: dated article cards in a grid.
 * Each row: 1) date  2) title link
 * @param {Element} block The news-cards block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [dateCell, linkCell] = row.children;
    const link = linkCell?.querySelector('a');
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const card = document.createElement(link ? 'a' : 'div');
    card.className = 'news-cards-card';
    if (link) {
      card.href = link.href;
      if (link.target) card.target = link.target;
    }

    const date = document.createElement('span');
    date.className = 'news-cards-date';
    date.append(createIcon('calendar'));
    const dateText = dateCell?.textContent.trim() || '';
    const time = document.createElement('time');
    time.textContent = dateText;
    const parsed = Date.parse(dateText);
    if (!Number.isNaN(parsed)) time.dateTime = new Date(parsed).toISOString().slice(0, 10);
    date.append(time);

    const title = document.createElement('h3');
    title.textContent = (link || linkCell)?.textContent.trim() || '';

    const more = document.createElement('span');
    more.className = 'news-cards-more';
    more.textContent = 'Read article';

    card.append(date, title, more);
    li.append(card);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
