/**
 * PEKAT VISION Design System — Filter Menu Component
 * ===================================================
 * Self-contained filter menu with checkbox options for
 * filtering table columns. Supports click-outside-to-close
 * and onChange callbacks with a Set of checked values.
 */

export class PkvFilterMenu {
  /**
   * @param {HTMLElement} element - The root .pkv-filter-menu element.
   * @param {Object} [options={}] - Configuration options.
   * @param {Array<{value:string,label:string,checked:boolean}>} [options.options]
   *   Array of option definitions. If omitted, uses existing DOM checkboxes.
   * @param {Function} [options.onChange] - Called when selection changes.
   *   Receives a Set of checked string values.
   */
  constructor(element, options = {}) {
    this.element = element;
    this.options = options;
    this.isOpen = false;

    this.trigger = this.element.querySelector('.pkv-filter-menu__trigger');
    this.menu = this.element.querySelector('.pkv-filter-menu__menu');

    // If options array is provided, render options into the menu
    if (Array.isArray(this.options.options) && this.options.options.length > 0) {
      this._renderOptions(this.options.options);
    }

    this.checkboxes = Array.from(this.menu.querySelectorAll('input[type="checkbox"]'));

    this._onTriggerClick = this._onTriggerClick.bind(this);
    this._onOptionClick = this._onOptionClick.bind(this);
    this._onCheckboxChange = this._onCheckboxChange.bind(this);
    this._onDocumentClick = this._onDocumentClick.bind(this);
    this._onKeydown = this._onKeydown.bind(this);

    this.trigger.addEventListener('click', this._onTriggerClick);
    this.menu.addEventListener('click', this._onOptionClick);
    this.checkboxes.forEach((cb) => {
      cb.addEventListener('change', this._onCheckboxChange);
    });
  }

  _renderOptions(optionDefs) {
    this.menu.innerHTML = '';
    optionDefs.forEach((def) => {
      const label = document.createElement('label');
      label.className = 'pkv-filter-menu__option';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = def.value;
      checkbox.checked = !!def.checked;
      const span = document.createElement('span');
      span.textContent = def.label;
      label.appendChild(checkbox);
      label.appendChild(span);
      this.menu.appendChild(label);
    });
  }

  _onTriggerClick(event) {
    event.stopPropagation();
    this.toggle();
  }

  _onOptionClick(event) {
    const option = event.target.closest('.pkv-filter-menu__option');
    if (!option) return;

    const checkbox = option.querySelector('input[type="checkbox"]');
    if (!checkbox) return;

    // If the click was directly on the checkbox, let its change event handle it.
    // Otherwise, prevent default label behavior and toggle the checkbox ourselves.
    if (event.target !== checkbox) {
      event.preventDefault();
      checkbox.checked = !checkbox.checked;
      this._onCheckboxChange();
    }
  }

  _onCheckboxChange() {
    if (typeof this.options.onChange === 'function') {
      this.options.onChange(this.getCheckedValues());
    }
  }

  _onDocumentClick(event) {
    if (!this.element.contains(event.target)) {
      this.close();
    }
  }

  _onKeydown(event) {
    if (event.key === 'Escape') {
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
    if (this.isOpen) return;
    this.isOpen = true;
    this.element.classList.add('pkv-filter-menu--open');
    if (this.trigger) {
      this.trigger.setAttribute('aria-expanded', 'true');
    }
    document.addEventListener('click', this._onDocumentClick);
    document.addEventListener('keydown', this._onKeydown);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.element.classList.remove('pkv-filter-menu--open');
    if (this.trigger) {
      this.trigger.setAttribute('aria-expanded', 'false');
    }
    document.removeEventListener('click', this._onDocumentClick);
    document.removeEventListener('keydown', this._onKeydown);
  }

  /**
   * Returns a Set of checked checkbox values.
   * @returns {Set<string>}
   */
  getCheckedValues() {
    const values = new Set();
    this.checkboxes.forEach((cb) => {
      if (cb.checked) {
        values.add(cb.value);
      }
    });
    return values;
  }

  /**
   * Programmatically set which values are checked.
   * @param {Iterable<string>} values
   */
  setCheckedValues(values) {
    const valueSet = new Set(values);
    this.checkboxes.forEach((cb) => {
      cb.checked = valueSet.has(cb.value);
    });
    if (typeof this.options.onChange === 'function') {
      this.options.onChange(this.getCheckedValues());
    }
  }

  /**
   * Clean up event listeners.
   */
  destroy() {
    this.close();
    this.trigger.removeEventListener('click', this._onTriggerClick);
    this.menu.removeEventListener('click', this._onOptionClick);
    this.checkboxes.forEach((cb) => {
      cb.removeEventListener('change', this._onCheckboxChange);
    });
  }
}
