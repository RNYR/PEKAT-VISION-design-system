/**
 * PEKAT VISION Design System — Input Component
 * =============================================
 * Factory function for creating input elements.
 */

/**
 * Creates a PEKAT VISION input element.
 *
 * @param {string} [type='text'] - The input type: 'text' | 'search' | 'number' | 'date' | etc.
 * @param {string} [placeholder=''] - Placeholder text displayed when empty.
 * @param {string} [value=''] - Initial value of the input.
 * @returns {HTMLInputElement}
 */
export function createInput(type = 'text', placeholder = '', value = '') {
  const input = document.createElement('input');
  input.type = type;
  input.classList.add('pkv-input');
  input.placeholder = placeholder;
  input.value = value;

  return input;
}
