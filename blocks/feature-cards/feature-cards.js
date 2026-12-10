import createIcon from '../../scripts/icons.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const ICONS = ['shield', 'modules', 'article', 'find_in_page'];

/**
 * Feature cards: dark cards with an icon, title and checklist.
 * Each row: 1) title  2) text (list)
 * @param {Element} block The feature-cards block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, i) => {
    const [titleCell, textCell] = row.children;
    const li = document.createElement('li');
    li.className = 'feature-cards-card';
    moveInstrumentation(row, li);

    const icon = document.createElement('span');
    icon.className = 'feature-cards-icon';
    icon.append(createIcon(ICONS[i % ICONS.length]));

    const title = document.createElement('h3');
    title.textContent = titleCell?.textContent.trim() || '';

    const body = document.createElement('div');
    body.className = 'feature-cards-body';
    if (textCell) body.append(...textCell.childNodes);
    body.querySelectorAll('li').forEach((item) => item.prepend(createIcon('check')));
    body.querySelectorAll('a.button').forEach((a) => {
      a.classList.remove('button', 'primary', 'secondary');
      a.closest('.button-container')?.classList.remove('button-container');
    });

    li.append(icon, title, body);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
