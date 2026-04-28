import React, { useEffect, useRef, forwardRef } from 'react';
import '../vanilla/password-field/password-field.css';
import { PkvPasswordField } from '../vanilla/password-field/password-field.js';

export const PasswordField = forwardRef(function PasswordField(
  { value, onChange, placeholder, ...props },
  ref
) {
  const wrapperRef = useRef(null);
  const instRef = useRef(null);

  useEffect(() => {
    if (wrapperRef.current) {
      instRef.current = new PkvPasswordField(wrapperRef.current);
    }
  }, []);

  return (
    <div className="pkv-password-field" ref={wrapperRef} {...props}>
      <input
        ref={ref}
        type="password"
        className="pkv-password-field__input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      <button type="button" className="pkv-password-field__toggle" aria-label="Show password">
        👁
      </button>
    </div>
  );
});
