/**
 * PEKAT VISION Design System — Button Component
 * =============================================
 * Factory function for creating button elements.
 */

/**
 * Creates a PEKAT VISION button element.
 *
 * @param {string} label - The text displayed on the button.
 * @param {string} [variant='primary'] - The visual style: 'primary' | 'danger' | 'secondary' | 'subtle'.
 * @param {Function|null} [onClick=null] - Optional click handler.
 * @returns {HTMLButtonElement}
 */
export function createButton(label, variant = 'primary', onClick = null) {
  const button = document.createElement('button');
  button.classList.add('pkv-button', `pkv-button--${variant}`);
  button.textContent = label;

  if (typeof onClick === 'function') {
    button.addEventListener('click', onClick);
  }

  return button;
}
