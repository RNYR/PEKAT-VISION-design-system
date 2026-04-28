import React, { useEffect, useRef } from 'react';
import '../vanilla/filter-menu/filter-menu.css';
import { PkvFilterMenu } from '../vanilla/filter-menu/filter-menu.js';

export function FilterMenu({ options = [], onChange, ...props }) {
  const ref = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (ref.current) {
      menuRef.current = new PkvFilterMenu(ref.current, { onChange });
    }
    return () => {
      if (menuRef.current) {
        menuRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="pkv-filter-menu" ref={ref} {...props}>
      <button
        className="pkv-filter-menu__trigger"
        aria-label="Filter columns"
        aria-haspopup="true"
        aria-expanded="false"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
      </button>
      <div className="pkv-filter-menu__menu" role="menu">
        {options.map((opt) => (
          <label key={opt.value} className="pkv-filter-menu__option">
            <input type="checkbox" value={opt.value} defaultChecked={opt.checked} />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
