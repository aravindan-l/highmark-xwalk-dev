import createIcon from '../../scripts/icons.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Quick links: a row of icon + label tiles.
 * Each row: 1) icon name  2) link
 * @param {Element} block The quick-links block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [iconCell, linkCell] = row.children;
    const link = (linkCell || iconCell)?.querySelector('a');
    const iconName = linkCell ? iconCell.textContent : '';
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    const tile = document.createElement(link ? 'a' : 'div');
    tile.className = 'quick-links-tile';
    if (link) {
      tile.href = link.href;
      if (link.target) tile.target = link.target;
      if (/^https?:/.test(link.href) && new URL(link.href).host !== window.location.host) {
        tile.rel = 'noopener';
      }
    }
    const icon = document.createElement('span');
    icon.className = 'quick-links-icon';
    icon.append(createIcon(iconName));
    const label = document.createElement('span');
    label.className = 'quick-links-label';
    label.textContent = (link || linkCell || iconCell).textContent.trim();
    tile.append(icon, label);
    li.append(tile);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
