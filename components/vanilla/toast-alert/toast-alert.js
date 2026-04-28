/**
 * PEKAT VISION — Toast/Alert Component
 * Singleton toast notification manager.
 */

export class PkvToast {
  static _instance = null;

  constructor() {
    if (PkvToast._instance) {
      return PkvToast._instance;
    }
    this._container = null;
    PkvToast._instance = this;
  }

  static get instance() {
    if (!PkvToast._instance) {
      PkvToast._instance = new PkvToast();
    }
    return PkvToast._instance;
  }

  _ensureContainer() {
    if (!this._container || !document.body.contains(this._container)) {
      this._container = document.createElement('div');
      this._container.className = 'pkv-toast-container';
      document.body.appendChild(this._container);
    }
    return this._container;
  }

  _show(message, type = 'info', duration = 3000) {
    const container = this._ensureContainer();

    const toast = document.createElement('div');
    toast.className = `pkv-toast pkv-toast--${type}`;

    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'pkv-toast__close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = '&times;';
    toast.appendChild(closeBtn);

    container.appendChild(toast);

    let timeoutId;

    const dismiss = () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (toast.parentElement) {
        toast.remove();
      }
      // Clean up container if empty
      if (container.children.length === 0 && container.parentElement) {
        container.remove();
        this._container = null;
      }
    };

    closeBtn.addEventListener('click', dismiss);

    if (duration > 0) {
      timeoutId = setTimeout(dismiss, duration);
    }

    return toast;
  }

  static show(message, type = 'info', duration = 3000) {
    return PkvToast.instance._show(message, type, duration);
  }

  static success(message, duration = 3000) {
    return PkvToast.show(message, 'success', duration);
  }

  static error(message, duration = 3000) {
    return PkvToast.show(message, 'error', duration);
  }

  static info(message, duration = 3000) {
    return PkvToast.show(message, 'info', duration);
  }
}
