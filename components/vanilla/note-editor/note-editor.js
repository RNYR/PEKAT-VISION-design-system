/**
 * PEKAT VISION Design System — Note Editor Component
 * ==================================================
 * Self-contained inline note editor for adding and editing item notes.
 *
 * States:
 *   - has-note + readonly: displays existing note, hover reveals edit/delete
 *   - empty: no note, click input to enter edit mode
 *   - editing: input is editable, save button visible
 */

export class PkvNoteEditor {
  /**
   * @param {HTMLElement} element - Container element to render the editor into.
   * @param {Object} [options={}]
   * @param {string} [options.value=''] - Initial note value.
   * @param {Function|null} [options.onSave=null] - Called with the saved value.
   * @param {Function|null} [options.onDelete=null] - Called when delete is clicked.
   * @param {string} [options.placeholder='Add a note...'] - Placeholder text.
   */
  constructor(element, options = {}) {
    this.element = element;
    this.value = options.value || '';
    this.onSave = options.onSave || null;
    this.onDelete = options.onDelete || null;
    this.placeholder = options.placeholder || 'Add a note...';

    this._originalValue = this.value;
    this._buildDOM();
    this._bindEvents();
    this._applyState();
  }

  _buildDOM() {
    this.element.classList.add('pkv-note-editor');

    this.input = document.createElement('input');
    this.input.classList.add('pkv-note-editor__input');
    this.input.placeholder = this.placeholder;

    this.editBtn = document.createElement('button');
    this.editBtn.classList.add('pkv-note-editor__btn', 'pkv-note-editor__btn--edit');
    this.editBtn.innerHTML = '\u270E'; // ✎
    this.editBtn.title = 'Edit';

    this.deleteBtn = document.createElement('button');
    this.deleteBtn.classList.add('pkv-note-editor__btn', 'pkv-note-editor__btn--del');
    this.deleteBtn.innerHTML = '&times;';
    this.deleteBtn.title = 'Delete';

    this.saveBtn = document.createElement('button');
    this.saveBtn.classList.add('pkv-note-editor__btn', 'pkv-note-editor__btn--save');
    this.saveBtn.innerHTML = '\u2713'; // ✓
    this.saveBtn.title = 'Save';

    this.element.appendChild(this.input);
    this.element.appendChild(this.editBtn);
    this.element.appendChild(this.deleteBtn);
    this.element.appendChild(this.saveBtn);
  }

  _applyState() {
    if (this.value) {
      this.element.classList.add('pkv-note-editor--has-note', 'pkv-note-editor--readonly');
      this.input.value = this.value;
      this.input.readOnly = true;
      this.saveBtn.style.display = 'none';
    } else {
      this.element.classList.add('pkv-note-editor--empty');
      this.input.value = '';
      this.input.readOnly = true;
      this.saveBtn.style.display = 'none';
      this.editBtn.style.display = 'none';
      this.deleteBtn.style.display = 'none';
    }
  }

  _bindEvents() {
    this.input.addEventListener('click', () => {
      if (this.element.classList.contains('pkv-note-editor--empty')) {
        this._enterEditMode();
      }
    });

    this.editBtn.addEventListener('click', () => this._enterEditMode());
    this.saveBtn.addEventListener('click', () => this._save());
    this.deleteBtn.addEventListener('click', () => this._delete());

    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this._save();
      } else if (e.key === 'Escape') {
        this._cancel();
      }
    });
  }

  _enterEditMode() {
    this.element.classList.remove('pkv-note-editor--readonly', 'pkv-note-editor--empty');
    this.element.classList.add('pkv-note-editor--editing');
    this.input.readOnly = false;
    this.input.focus();
    this.saveBtn.style.display = '';

    if (this.element.classList.contains('pkv-note-editor--has-note')) {
      this.editBtn.style.display = 'none';
      this.deleteBtn.style.display = 'none';
    }
  }

  _save() {
    const newValue = this.input.value.trim();

    this.value = newValue;
    this._originalValue = newValue;

    if (typeof this.onSave === 'function') {
      this.onSave(this.value);
    }

    this._exitEditMode();
  }

  _cancel() {
    this.input.value = this._originalValue;
    this._exitEditMode();
  }

  _delete() {
    if (typeof this.onDelete === 'function') {
      this.onDelete();
    }
  }

  _exitEditMode() {
    this.element.classList.remove('pkv-note-editor--editing');

    if (this.value) {
      this.element.classList.add('pkv-note-editor--readonly');
      this.input.readOnly = true;
      this.editBtn.style.display = '';
      this.deleteBtn.style.display = '';
      this.element.classList.add('pkv-note-editor--has-note');
    } else {
      this.element.classList.add('pkv-note-editor--empty');
      this.input.readOnly = true;
      this.editBtn.style.display = 'none';
      this.deleteBtn.style.display = 'none';
      this.element.classList.remove('pkv-note-editor--has-note');
    }

    this.saveBtn.style.display = 'none';
  }
}
