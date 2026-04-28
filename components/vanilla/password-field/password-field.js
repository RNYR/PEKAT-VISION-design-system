/**
 * PEKAT VISION Design System — Password Field Component
 * ======================================================
 * Class for managing a password input with visibility toggle.
 */

export class PkvPasswordField {
  /**
   * Creates a PEKAT VISION password field instance.
   *
   * @param {HTMLElement} element - The wrapper element containing the input and toggle button.
   */
  constructor(element) {
    this.element = element;
    this.input = element.querySelector('.pkv-password-field__input');
    this.toggle = element.querySelector('.pkv-password-field__toggle');

    if (!this.input || !this.toggle) {
      throw new Error('PkvPasswordField: element must contain .pkv-password-field__input and .pkv-password-field__toggle');
    }

    this.toggle.addEventListener('click', () => this._handleToggle());
  }

  /**
   * Handles the toggle button click.
   * @private
   */
  _handleToggle() {
    const isPassword = this.input.type === 'password';
    this.input.type = isPassword ? 'text' : 'password';
    this.toggle.textContent = isPassword ? '🔒' : '👁';
    this.toggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  }
}
