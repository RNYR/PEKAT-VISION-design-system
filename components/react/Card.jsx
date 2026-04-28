import React from 'react';
import '../vanilla/card/card.css';

export function Card({ variant = '', title, children, ...props }) {
  return (
    <div className={`pkv-card ${variant ? `pkv-card--${variant}` : ''}`.trim()} {...props}>
      {title && (
        <div className="pkv-card__header">
          <div>
            <h2 className="pkv-card__title">{title}</h2>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
