/**
 * PEKAT VISION Design System — Color Picker Component
 * ===================================================
 * Self-contained HSV color picker with canvas-based gradients,
 * mouse interaction, and real-time hex preview.
 */

export class PkvColorPicker {
  /**
   * @param {HTMLElement} element - The root .pkv-color-picker element.
   * @param {Object} [options={}] - Configuration options.
   * @param {Function} [options.onApply] - Callback invoked with the selected hex color when Apply is clicked.
   */
  constructor(element, options = {}) {
    this.element = element;
    this.options = options;
    this.onApply = typeof options.onApply === 'function' ? options.onApply : null;

    this.svCanvas = this.element.querySelector('.pkv-color-picker__sv');
    this.hueCanvas = this.element.querySelector('.pkv-color-picker__hue');
    this.preview = this.element.querySelector('.pkv-color-picker__preview');
    this.hexInput = this.element.querySelector('.pkv-color-picker__hex');
    this.applyButton = this.element.querySelector('.pkv-color-picker__apply');

    if (!this.svCanvas || !this.hueCanvas) {
      throw new Error('PkvColorPicker: SV and Hue canvases are required.');
    }

    this.svCtx = this.svCanvas.getContext('2d');
    this.hueCtx = this.hueCanvas.getContext('2d');

    // Internal HSV state
    this.hue = 200;
    this.saturation = 0.85;
    this.value = 0.82;

    this._isDraggingSv = false;
    this._isDraggingHue = false;

    // Bind handlers
    this._onSvMouseDown = this._onSvMouseDown.bind(this);
    this._onHueMouseDown = this._onHueMouseDown.bind(this);
    this._onMouseMove = this._onMouseMove.bind(this);
    this._onMouseUp = this._onMouseUp.bind(this);
    this._onHexInput = this._onHexInput.bind(this);
    this._onApplyClick = this._onApplyClick.bind(this);

    this._init();
  }

  _init() {
    this._drawHueCanvas();
    this._drawSvCanvas();
    this._updatePreview();

    this.svCanvas.addEventListener('mousedown', this._onSvMouseDown);
    this.hueCanvas.addEventListener('mousedown', this._onHueMouseDown);
    document.addEventListener('mousemove', this._onMouseMove);
    document.addEventListener('mouseup', this._onMouseUp);

    if (this.hexInput) {
      this.hexInput.addEventListener('input', this._onHexInput);
    }

    if (this.applyButton) {
      this.applyButton.addEventListener('click', this._onApplyClick);
    }
  }

  /* ================================================================
     Canvas Drawing
     ================================================================ */

  _drawHueCanvas() {
    const ctx = this.hueCtx;
    const width = this.hueCanvas.width;
    const height = this.hueCanvas.height;

    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#ff0000');
    gradient.addColorStop(1 / 6, '#ffff00');
    gradient.addColorStop(2 / 6, '#00ff00');
    gradient.addColorStop(3 / 6, '#00ffff');
    gradient.addColorStop(4 / 6, '#0000ff');
    gradient.addColorStop(5 / 6, '#ff00ff');
    gradient.addColorStop(1, '#ff0000');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Hue indicator
    const x = (this.hue / 360) * width;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 1, 0);
    ctx.lineTo(x - 1, height);
    ctx.moveTo(x + 1, 0);
    ctx.lineTo(x + 1, height);
    ctx.stroke();
  }

  _drawSvCanvas() {
    const ctx = this.svCtx;
    const width = this.svCanvas.width;
    const height = this.svCanvas.height;

    const rgb = this._hsvToRgb(this.hue, 1, 1);
    const baseColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

    ctx.clearRect(0, 0, width, height);

    // Base hue color
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    // White gradient (horizontal: white → transparent)
    const whiteGrad = ctx.createLinearGradient(0, 0, width, 0);
    whiteGrad.addColorStop(0, 'rgba(255,255,255,1)');
    whiteGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = whiteGrad;
    ctx.fillRect(0, 0, width, height);

    // Black gradient (vertical: transparent → black)
    const blackGrad = ctx.createLinearGradient(0, 0, 0, height);
    blackGrad.addColorStop(0, 'rgba(0,0,0,0)');
    blackGrad.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = blackGrad;
    ctx.fillRect(0, 0, width, height);

    // SV indicator
    const cx = this.saturation * width;
    const cy = (1 - this.value) * height;

    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  _updatePreview() {
    const rgb = this._hsvToRgb(this.hue, this.saturation, this.value);
    const hex = this._rgbToHex(rgb[0], rgb[1], rgb[2]);
    if (this.preview) {
      this.preview.style.backgroundColor = hex;
    }
    if (this.hexInput && document.activeElement !== this.hexInput) {
      this.hexInput.value = hex.toUpperCase();
    }
  }

  /* ================================================================
     Event Handlers
     ================================================================ */

  _onSvMouseDown(e) {
    e.preventDefault();
    this._isDraggingSv = true;
    this._updateSvFromEvent(e);
  }

  _onHueMouseDown(e) {
    e.preventDefault();
    this._isDraggingHue = true;
    this._updateHueFromEvent(e);
  }

  _onMouseMove(e) {
    if (this._isDraggingSv) {
      this._updateSvFromEvent(e);
    }
    if (this._isDraggingHue) {
      this._updateHueFromEvent(e);
    }
  }

  _onMouseUp() {
    this._isDraggingSv = false;
    this._isDraggingHue = false;
  }

  _updateSvFromEvent(e) {
    const rect = this.svCanvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    x = Math.max(0, Math.min(x, rect.width));
    y = Math.max(0, Math.min(y, rect.height));
    this.saturation = x / rect.width;
    this.value = 1 - (y / rect.height);
    this._drawSvCanvas();
    this._updatePreview();
  }

  _updateHueFromEvent(e) {
    const rect = this.hueCanvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    this.hue = (x / rect.width) * 360;
    this._drawHueCanvas();
    this._drawSvCanvas();
    this._updatePreview();
  }

  _onHexInput() {
    let hex = this.hexInput.value.trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      this.setColor(hex);
    }
  }

  _onApplyClick() {
    if (this.onApply) {
      this.onApply(this.getColor());
    }
    this.hide();
  }

  /* ================================================================
     Public API
     ================================================================ */

  show() {
    this.element.classList.add('pkv-color-picker--show');
  }

  hide() {
    this.element.classList.remove('pkv-color-picker--show');
  }

  /**
   * Set the current color from a hex string.
   * @param {string} hex - Hex color (e.g., '#0A99D1').
   */
  setColor(hex) {
    const rgb = this._hexToRgb(hex);
    if (!rgb) return;
    const hsv = this._rgbToHsv(rgb[0], rgb[1], rgb[2]);
    this.hue = hsv[0];
    this.saturation = hsv[1];
    this.value = hsv[2];
    this._drawHueCanvas();
    this._drawSvCanvas();
    this._updatePreview();
  }

  /**
   * Get the current color as an uppercase hex string.
   * @returns {string} Hex color (e.g., '#0A99D1').
   */
  getColor() {
    const rgb = this._hsvToRgb(this.hue, this.saturation, this.value);
    return this._rgbToHex(rgb[0], rgb[1], rgb[2]).toUpperCase();
  }

  /* ================================================================
     Color Conversion Utilities
     ================================================================ */

  _hsvToRgb(h, s, v) {
    let r, g, b;
    const i = Math.floor(h / 60);
    const f = h / 60 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);

    switch (i % 6) {
      case 0: r = v; g = t; b = p; break;
      case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break;
      case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break;
      case 5: r = v; g = p; b = q; break;
    }

    return [
      Math.round(r * 255),
      Math.round(g * 255),
      Math.round(b * 255)
    ];
  }

  _rgbToHsv(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;

    let h = 0;
    const s = max === 0 ? 0 : d / max;
    const v = max;

    if (d !== 0) {
      if (max === r) {
        h = ((g - b) / d + 6) % 6;
      } else if (max === g) {
        h = (b - r) / d + 2;
      } else {
        h = (r - g) / d + 4;
      }
      h *= 60;
    }

    return [h, s, v];
  }

  _rgbToHex(r, g, b) {
    return '#' + [r, g, b]
      .map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0'))
      .join('');
  }

  _hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ] : null;
  }
}
