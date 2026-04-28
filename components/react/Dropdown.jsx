import React, { useEffect, useRef } from 'react';
import '../vanilla/dropdown/dropdown.css';
import { PkvDropdown } from '../vanilla/dropdown/dropdown.js';

export function Dropdown({ options = [], value, onSelect, onManage, ...props }) {
  const ref = useRef(null);
  const ddRef = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ddRef.current = new PkvDropdown(ref.current, { onSelect, onManage });
      if (value) {
        ddRef.current.setValue(value);
      }
    }
    return () => {
      if (ddRef.current) {
        ddRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (ddRef.current && value !== undefined) {
      ddRef.current.setValue(value);
    }
  }, [value]);

  return (
    <div className="pkv-dropdown" ref={ref} {...props}>
      <div className="pkv-dropdown__trigger">{value || 'Select...'}</div>
      <div className="pkv-dropdown__menu">
        {options.map((opt) => (
          <div key={opt.value} className="pkv-dropdown__item" data-value={opt.value}>
            {opt.label}
          </div>
        ))}
        <div className="pkv-dropdown__separator"></div>
        <div className="pkv-dropdown__manage">Manage options</div>
      </div>
    </div>
  );
}
