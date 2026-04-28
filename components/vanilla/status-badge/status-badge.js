const STATUS_MAP = {
  'Feasibility': 'feas',
  'Development': 'devel',
  'Sales': 'sales',
  'Customer': 'onsite',
  'Loaned': 'loaned',
};

export function statusClassFromLabel(label) {
  const key = STATUS_MAP[label];
  return key ? `pkv-status-badge--${key}` : '';
}

export function createStatusBadge(label, statusKey = '', customColor = '') {
  const badge = document.createElement('span');
  badge.classList.add('pkv-status-badge');

  const key = statusKey || STATUS_MAP[label] || 'custom';
  badge.classList.add(`pkv-status-badge--${key}`);

  if (customColor) {
    badge.style.background = customColor;
  }

  badge.textContent = label;
  return badge;
}
