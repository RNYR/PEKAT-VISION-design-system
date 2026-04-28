import React from 'react';
import '../vanilla/button/button.css';

export function Button({ variant = 'primary', children, ...props }) {
  return (
    <button className={`pkv-button pkv-button--${variant}`} {...props}>
      {children}
    </button>
  );
}
