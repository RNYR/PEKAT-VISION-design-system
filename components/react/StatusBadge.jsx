import React from 'react';
import '../vanilla/status-badge/status-badge.css';

const STATUS_MAP = {
  'Feasibility': 'feas',
  'Development': 'devel',
  'Sales': 'sales',
  'Customer': 'onsite',
  'Loaned': 'loaned',
};

export function StatusBadge({ label, statusKey = '', customColor, ...props }) {
  const key = statusKey || STATUS_MAP[label] || 'custom';
  return (
    <span
      className={`pkv-status-badge pkv-status-badge--${key}`}
      style={customColor ? { background: customColor } : undefined}
      {...props}
    >
      {label}
    </span>
  );
}
