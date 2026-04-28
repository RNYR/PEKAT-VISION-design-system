/**
 * PEKAT VISION — Table Component
 * ================================
 * Programmatic table builder.
 *
 * @param {string[]} headers    - Array of header strings
 * @param {string[][]} rows     - Array of row arrays
 * @param {string[]} colClasses - Optional CSS class per column
 * @returns {HTMLTableElement}
 */
export function createTable(headers, rows, colClasses = []) {
  const table = document.createElement('table');
  table.className = 'pkv-table';

  // Build thead
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  headers.forEach((headerText, index) => {
    const th = document.createElement('th');
    th.textContent = headerText;
    if (colClasses[index]) {
      th.className = colClasses[index];
    }
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Build tbody
  const tbody = document.createElement('tbody');

  rows.forEach((row) => {
    const tr = document.createElement('tr');

    row.forEach((cellText, index) => {
      const td = document.createElement('td');
      td.textContent = cellText;
      if (colClasses[index]) {
        td.className = colClasses[index];
      }
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  table.appendChild(tbody);

  return table;
}
