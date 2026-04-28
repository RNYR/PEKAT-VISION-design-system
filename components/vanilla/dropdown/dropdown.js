/**
 * PEKAT VISION Design System — Dropdown Component
 * ================================================
 * Self-contained dropdown with item selection, separators,
 * manage footer, and disabled state support.
 */

export class PkvDropdown {
  /**
   * @param {HTMLElement} element - The root .pkv-dropdown element.
   * @param {Object} [options={}] - Configuration options.
   * @param {Function} [options.onSelect] - Called when an item is selected.
   *   Receives (value, text) where value is the data-value attribute.
   * @param {Function} [options.onManage] - Called when the manage footer is clicked.
   */
  constructor(element, options = {}) {
    this.element = element;
    this.options = options;
    this.isOpen = false;
    this.isDisabled = this.element.classList.contains('pkv-dropdown--disabled');

    this.trigger = this.element.querySelector('.pkv-dropdown__trigger');
    this.menu = this.element.querySelector('.pkv-dropdown__menu');

    this._onTriggerClick = this._onTriggerClick.bind(this);
    this._onItemClick = this._onItemClick.bind(this);
    this._onManageClick = this._onManageClick.bind(this);
    this._onDocumentClick = this._onDocumentClick.bind(this);

    this.trigger.addEventListener('click', this._onTriggerClick);
    this.menu.addEventListener('click', this._onItemClick);

    const manageEl = this.menu.querySelector('.pkv-dropdown__manage');
    if (manageEl) {
      manageEl.addEventListener('click', this._onManageClick);
    }
  }

  _onTriggerClick(event) {
    event.stopPropagation();
    if (this.isDisabled) return;
    this.toggle();
  }

  _onItemClick(event) {
    const item = event.target.closest('.pkv-dropdown__item');
    if (!item) return;

    const value = item.dataset.value;
    const text = item.textContent;
    this.setValue(text);
    this.close();

    if (typeof this.options.onSelect === 'function') {
      this.options.onSelect(value, text);
    }
  }

  _onManageClick(event) {
    event.stopPropagation();
    this.close();

    if (typeof this.options.onManage === 'function') {
      this.options.onManage();
    }
  }

  _onDocumentClick(event) {
    if (!this.element.contains(event.target)) {
      this.close();
    }
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    if (this.isDisabled || this.isOpen) return;
    this.isOpen = true;
    this.element.classList.add('pkv-dropdown--open');
    document.addEventListener('click', this._onDocumentClick);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.element.classList.remove('pkv-dropdown--open');
    document.removeEventListener('click', this._onDocumentClick);
  }

  /**
   * Updates the trigger text.
   * @param {string} text
   */
  setValue(text) {
    this.trigger.textContent = text;
  }

  disable() {
    this.isDisabled = true;
    this.element.classList.add('pkv-dropdown--disabled');
    this.close();
  }

  enable() {
    this.isDisabled = false;
    this.element.classList.remove('pkv-dropdown--disabled');
  }
}
