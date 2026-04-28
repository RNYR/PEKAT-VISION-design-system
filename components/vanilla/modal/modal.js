/**
 * PEKAT VISION Design System — Modal Component
 * =============================================
 * Self-contained modal dialog with overlay click, Escape key,
 * and body scroll lock support.
 */

export class PkvModal {
  /**
   * @param {string|HTMLElement} element - The root .pkv-modal element or its ID.
   */
  constructor(element) {
    if (typeof element === 'string') {
      this.element = document.getElementById(element);
    } else if (element instanceof HTMLElement) {
      this.element = element;
    } else {
      throw new TypeError('PkvModal constructor expects a string ID or a DOM element.');
    }

    if (!this.element) {
      throw new Error(`PkvModal: element "${element}" not found.`);
    }

    this._isOpen = false;
    this._previousBodyOverflow = '';
    this._previousBodyPaddingRight = '';

    this._onOverlayClick = this._onOverlayClick.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this.element.addEventListener('click', this._onOverlayClick);
  }

  _onOverlayClick(event) {
    if (event.target === this.element) {
      this.close();
    }
  }

  _onKeyDown(event) {
    if (event.key === 'Escape') {
      this.close();
    }
  }

  _lockBodyScroll() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    this._previousBodyOverflow = document.body.style.overflow;
    this._previousBodyPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  _unlockBodyScroll() {
    document.body.style.overflow = this._previousBodyOverflow;
    document.body.style.paddingRight = this._previousBodyPaddingRight;
  }

  open() {
    if (this._isOpen) return;
    this._isOpen = true;
    this.element.classList.add('pkv-modal--show');
    this._lockBodyScroll();
    document.addEventListener('keydown', this._onKeyDown);
  }

  close() {
    if (!this._isOpen) return;
    this._isOpen = false;
    this.element.classList.remove('pkv-modal--show');
    this._unlockBodyScroll();
    document.removeEventListener('keydown', this._onKeyDown);
  }

  isOpen() {
    return this._isOpen;
  }
}
