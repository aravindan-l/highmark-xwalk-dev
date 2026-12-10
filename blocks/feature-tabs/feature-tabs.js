import createIcon from '../../scripts/icons.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

let instance = 0;

/**
 * Feature tabs: card-style tab buttons with a detail panel underneath.
 * Each row: 1) tab title  2) panel content
 * @param {Element} block The feature-tabs block element
 */
export default function decorate(block) {
  instance += 1;
  const tablist = document.createElement('div');
  tablist.className = 'feature-tabs-list';
  tablist.setAttribute('role', 'tablist');
  const panels = document.createElement('div');
  panels.className = 'feature-tabs-panels';

  const rows = [...block.children];
  rows.forEach((row, i) => {
    const [titleCell, contentCell] = row.children;
    const id = `feature-tabs-${instance}-${i}`;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'feature-tabs-tab';
    button.id = `${id}-tab`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `${id}-panel`);
    button.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    button.tabIndex = i === 0 ? 0 : -1;
    const icon = document.createElement('span');
    icon.className = 'feature-tabs-icon';
    icon.append(createIcon('bell'));
    const label = document.createElement('span');
    label.className = 'feature-tabs-label';
    label.textContent = titleCell?.textContent.trim() || `Tab ${i + 1}`;
    button.append(icon, label);
    tablist.append(button);

    const panel = document.createElement('div');
    panel.className = 'feature-tabs-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.hidden = i !== 0;
    moveInstrumentation(row, panel);
    if (contentCell) panel.append(...contentCell.childNodes);
    // the trailing standalone link reads as an arrow link, not a button
    panel.querySelectorAll('a.button').forEach((a) => {
      a.classList.remove('button', 'primary', 'secondary');
      a.classList.add('feature-tabs-more');
      a.closest('.button-container')?.classList.remove('button-container');
    });
    panels.append(panel);
  });

  const tabs = [...tablist.children];
  const select = (index, focus = false) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      panels.children[i].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
      if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
    });
  });

  block.replaceChildren(tablist, panels);
}
