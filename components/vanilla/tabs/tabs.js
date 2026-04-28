/**
 * PEKAT VISION Design System — Tabs Component
 * =============================================
 * Self-contained tabs component with click and keyboard navigation.
 */

export class PkvTabs {
  /**
   * @param {HTMLElement} element - The root .pkv-tabs element containing tab buttons and panels.
   */
  constructor(element) {
    if (!(element instanceof HTMLElement)) {
      throw new TypeError('PkvTabs constructor expects a DOM element.');
    }

    this.element = element;
    this.tabs = Array.from(this.element.querySelectorAll('.pkv-tabs__tab'));
    this.panels = Array.from(this.element.querySelectorAll('.pkv-tabs__panel'));

    if (this.tabs.length === 0) {
      throw new Error('PkvTabs: no tab buttons found.');
    }

    this._activeIndex = this.tabs.findIndex(tab => tab.classList.contains('pkv-tabs__tab--active'));
    if (this._activeIndex === -1) {
      this._activeIndex = 0;
    }

    this._onTabClick = this._onTabClick.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this.tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => this.switchTo(index));
    });

    this.element.addEventListener('keydown', this._onKeyDown);
  }

  _onTabClick(event) {
    const index = this.tabs.indexOf(event.currentTarget);
    if (index !== -1) {
      this.switchTo(index);
    }
  }

  _onKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (this._activeIndex + 1) % this.tabs.length;
      this.switchTo(nextIndex);
      this.tabs[nextIndex].focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (this._activeIndex - 1 + this.tabs.length) % this.tabs.length;
      this.switchTo(prevIndex);
      this.tabs[prevIndex].focus();
    }
  }

  /**
   * Switches to the tab at the given index.
   * @param {number} index - Zero-based index of the tab to activate.
   */
  switchTo(index) {
    if (index < 0 || index >= this.tabs.length) {
      throw new RangeError(`PkvTabs: index ${index} is out of range.`);
    }

    if (this._activeIndex === index) return;

    const currentTab = this.tabs[this._activeIndex];
    const currentPanel = this.panels[this._activeIndex];
    const nextTab = this.tabs[index];
    const nextPanel = this.panels[index];

    if (currentTab) {
      currentTab.classList.remove('pkv-tabs__tab--active');
      currentTab.setAttribute('aria-selected', 'false');
    }
    if (currentPanel) {
      currentPanel.classList.remove('pkv-tabs__panel--active');
    }

    nextTab.classList.add('pkv-tabs__tab--active');
    nextTab.setAttribute('aria-selected', 'true');
    if (nextPanel) {
      nextPanel.classList.add('pkv-tabs__panel--active');
    }

    this._activeIndex = index;
  }

  /**
   * Returns the index of the currently active tab.
   * @returns {number}
   */
  getActiveIndex() {
    return this._activeIndex;
  }
}
