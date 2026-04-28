/**
 * PEKAT VISION Design System — Empty State Component
 * ===================================================
 * Factory function for creating empty state elements.
 */

/**
 * Creates a PEKAT VISION empty state element.
 *
 * @param {string} icon - The icon/emoji displayed above the title.
 * @param {string} title - The heading text.
 * @param {string} description - The body text explaining the empty state.
 * @param {HTMLElement|null} [actionButton=null] - Optional button or action element to append.
 * @returns {HTMLDivElement}
 */
export function createEmptyState(icon, title, description, actionButton = null) {
  const container = document.createElement('div');
  container.classList.add('pkv-empty-state');

  const iconEl = document.createElement('div');
  iconEl.classList.add('pkv-empty-state__icon');
  iconEl.textContent = icon;
  container.appendChild(iconEl);

  const titleEl = document.createElement('div');
  titleEl.classList.add('pkv-empty-state__title');
  titleEl.textContent = title;
  container.appendChild(titleEl);

  const descEl = document.createElement('div');
  descEl.classList.add('pkv-empty-state__desc');
  descEl.textContent = description;
  container.appendChild(descEl);

  if (actionButton) {
    const actionEl = document.createElement('div');
    actionEl.classList.add('pkv-empty-state__action');
    actionEl.appendChild(actionButton);
    container.appendChild(actionEl);
  }

  return container;
}
