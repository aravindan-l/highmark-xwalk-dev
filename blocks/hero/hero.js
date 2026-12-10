/**
 * Hero: dark banner with an eyebrow badge, heading, intro, buttons and a photo.
 * Rows: 1) image  2) text (eyebrow, heading, intro, buttons)
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cell = row.querySelector(':scope > div') || row;
    if (row.querySelector('picture') && !row.querySelector('h1, h2') && !row.textContent.trim()) {
      row.classList.add('hero-media');
    } else {
      row.classList.add('hero-content');
    }
    cell.classList.add('hero-cell');
  });

  const content = block.querySelector('.hero-content .hero-cell');
  if (!content) return;

  // first short paragraph before the heading becomes the badge
  const heading = content.querySelector('h1, h2');
  const first = content.firstElementChild;
  if (first && first !== heading && first.tagName === 'P' && !first.querySelector('a')) {
    first.classList.remove('eyebrow');
    first.classList.add('hero-badge');
  }

  // group buttons into one row
  const buttons = [...content.querySelectorAll(':scope > .button-container')];
  if (buttons.length) {
    const group = document.createElement('div');
    group.className = 'hero-buttons';
    buttons[0].before(group);
    group.append(...buttons);
  }
}
