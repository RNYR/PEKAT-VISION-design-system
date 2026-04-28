/**
 * PEKAT VISION Design System — Pagination Component
 * ==================================================
 * Self-contained pagination bar with page size selector,
 * smart ellipsis, and page number navigation.
 */

export class PkvPagination {
  /**
   * @param {HTMLElement} element - The container element.
   * @param {Object} [options={}] - Configuration options.
   * @param {number} [options.currentPage=1] - Current active page (1-based).
   * @param {number} [options.pageSize=25] - Number of items per page.
   * @param {number} [options.totalItems=0] - Total number of items.
   * @param {Function} [options.onPageChange] - Called when page changes. Receives (page).
   * @param {Function} [options.onPageSizeChange] - Called when page size changes. Receives (size).
   * @param {number[]} [options.pageSizeOptions=[10,25,50,100]] - Available page sizes.
   */
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      currentPage: 1,
      pageSize: 25,
      totalItems: 0,
      onPageChange: null,
      onPageSizeChange: null,
      pageSizeOptions: [10, 25, 50, 100],
      ...options
    };

    this.currentPage = this.options.currentPage;
    this.pageSize = this.options.pageSize;

    this.render();
  }

  /**
   * Renders the pagination bar into the container element.
   */
  render() {
    const totalPages = Math.ceil(this.options.totalItems / this.pageSize) || 1;
    const startItem = (this.currentPage - 1) * this.pageSize + 1;
    const endItem = Math.min(this.currentPage * this.pageSize, this.options.totalItems);

    const leftSection = document.createElement('div');
    leftSection.className = 'pkv-pagination__left';

    const label = document.createElement('span');
    label.className = 'pkv-pagination__label';
    label.textContent = 'Items per page:';

    const controls = document.createElement('div');
    controls.className = 'pkv-pagination__controls';

    this.options.pageSizeOptions.forEach((size) => {
      const btn = document.createElement('button');
      btn.className = 'pkv-pagination__btn';
      btn.textContent = size;
      if (size === this.pageSize) {
        btn.classList.add('pkv-pagination__btn--active');
      }
      btn.addEventListener('click', () => {
        if (size === this.pageSize) return;
        this.pageSize = size;
        this.currentPage = 1;
        if (typeof this.options.onPageSizeChange === 'function') {
          this.options.onPageSizeChange(size);
        }
        this.render();
      });
      controls.appendChild(btn);
    });

    const info = document.createElement('span');
    info.className = 'pkv-pagination__info';
    info.textContent = `Showing ${startItem}–${endItem} of ${this.options.totalItems}`;

    leftSection.appendChild(label);
    leftSection.appendChild(controls);
    leftSection.appendChild(info);

    const rightSection = document.createElement('div');
    rightSection.className = 'pkv-pagination__right';

    const navControls = document.createElement('div');
    navControls.className = 'pkv-pagination__controls';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'pkv-pagination__btn';
    prevBtn.textContent = 'Prev';
    prevBtn.disabled = this.currentPage === 1;
    prevBtn.addEventListener('click', () => this._goToPage(this.currentPage - 1));

    const nextBtn = document.createElement('button');
    nextBtn.className = 'pkv-pagination__btn';
    nextBtn.textContent = 'Next';
    nextBtn.disabled = this.currentPage === totalPages;
    nextBtn.addEventListener('click', () => this._goToPage(this.currentPage + 1));

    navControls.appendChild(prevBtn);
    navControls.appendChild(nextBtn);

    const numbers = document.createElement('div');
    numbers.className = 'pkv-pagination__numbers';
    numbers.appendChild(this._buildPageButtons(totalPages));

    rightSection.appendChild(navControls);
    rightSection.appendChild(numbers);

    this.element.innerHTML = '';
    this.element.className = 'pkv-pagination';
    this.element.appendChild(leftSection);
    this.element.appendChild(rightSection);
  }

  /**
   * Creates page number buttons with smart ellipsis.
   * @param {number} totalPages
   * @returns {DocumentFragment}
   */
  _buildPageButtons(totalPages) {
    const fragment = document.createDocumentFragment();
    const pages = this._getPageList(totalPages);

    pages.forEach((page) => {
      if (page === '...') {
        const ellipsis = document.createElement('span');
        ellipsis.className = 'pkv-pagination__ellipsis';
        ellipsis.textContent = '...';
        fragment.appendChild(ellipsis);
      } else {
        const btn = document.createElement('button');
        btn.className = 'pkv-pagination__btn';
        btn.textContent = page;
        if (page === this.currentPage) {
          btn.classList.add('pkv-pagination__btn--active');
        }
        btn.addEventListener('click', () => this._goToPage(page));
        fragment.appendChild(btn);
      }
    });

    return fragment;
  }

  /**
   * Generates the array of page numbers and ellipsis markers.
   * Shows first page, last page, and pages around the current page.
   * @param {number} totalPages
   * @returns {(number|string)[]}
   */
  _getPageList(totalPages) {
    const current = this.currentPage;
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    // Always show first page
    pages.push(1);

    if (current > 3) {
      pages.push('...');
    }

    // Pages around current
    const rangeStart = Math.max(2, current - 1);
    const rangeEnd = Math.min(totalPages - 1, current + 1);

    for (let i = rangeStart; i <= rangeEnd; i++) {
      pages.push(i);
    }

    if (current < totalPages - 2) {
      pages.push('...');
    }

    // Always show last page
    pages.push(totalPages);

    return pages;
  }

  /**
   * Navigates to a specific page and re-renders.
   * @param {number} page
   */
  _goToPage(page) {
    const totalPages = Math.ceil(this.options.totalItems / this.pageSize) || 1;
    if (page < 1 || page > totalPages || page === this.currentPage) return;

    this.currentPage = page;
    if (typeof this.options.onPageChange === 'function') {
      this.options.onPageChange(page);
    }
    this.render();
  }
}
