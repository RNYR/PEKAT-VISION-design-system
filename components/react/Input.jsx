import React, { forwardRef } from 'react';
import '../vanilla/input/input.css';

export const Input = forwardRef(function Input(
  { type = 'text', placeholder, value, onChange, variant = '', ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={`pkv-input ${variant ? `pkv-input--${variant}` : ''}`.trim()}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...props}
    />
  );
});
