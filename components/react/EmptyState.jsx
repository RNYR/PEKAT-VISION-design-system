import React from 'react';
import '../vanilla/empty-state/empty-state.css';

export function EmptyState({ icon, title, description, action, ...props }) {
  return (
    <div className="pkv-empty-state" {...props}>
      <div className="pkv-empty-state__icon">{icon}</div>
      <div className="pkv-empty-state__title">{title}</div>
      <div className="pkv-empty-state__desc">{description}</div>
      {action && <div className="pkv-empty-state__action">{action}</div>}
    </div>
  );
}
