import React, { useEffect, useRef } from 'react';
import '../vanilla/color-picker/color-picker.css';
import { PkvColorPicker } from '../vanilla/color-picker/color-picker.js';

export function ColorPicker({ color = '#0A99D1', onApply, ...props }) {
  const ref = useRef(null);
  const pickerRef = useRef(null);

  useEffect(() => {
    if (ref.current) {
      pickerRef.current = new PkvColorPicker(ref.current, { onApply });
      pickerRef.current.setColor(color);
    }
  }, []);

  return (
    <div className="pkv-color-picker" ref={ref} {...props}>
      <canvas className="pkv-color-picker__sv" width="192" height="120"></canvas>
      <canvas className="pkv-color-picker__hue" width="192" height="16"></canvas>
      <div className="pkv-color-picker__preview-row">
        <div className="pkv-color-picker__preview"></div>
        <input type="text" className="pkv-color-picker__hex" defaultValue="#0A99D1" maxLength={7} />
      </div>
      <div className="pkv-color-picker__actions">
        <button className="pkv-color-picker__apply">Apply</button>
      </div>
    </div>
  );
}
