/**
 * PEKAT VISION Design System — Card Component
 * ============================================
 * Factory function for creating card elements.
 */

/**
 * Creates a PEKAT VISION card element.
 *
 * @param {string} [title=''] - Optional card title text.
 * @param {string} [content=''] - Optional card body content (HTML string).
 * @param {string} [variant=''] - Optional variant modifier, e.g. 'buffer'.
 * @returns {HTMLElement}
 */
export function createCard(title = '', content = '', variant = '') {
  const card = document.createElement('div');
  card.classList.add('pkv-card');
  if (variant) {
    card.classList.add(`pkv-card--${variant}`);
  }

  if (title || content) {
    const body = document.createElement('div');

    if (title) {
      const titleEl = document.createElement('h2');
      titleEl.classList.add('pkv-card__title');
      titleEl.textContent = title;
      body.appendChild(titleEl);
    }

    if (content) {
      const contentEl = document.createElement('div');
      contentEl.innerHTML = content;
      body.appendChild(contentEl);
    }

    card.appendChild(body);
  }

  return card;
}
