import React, { useEffect, useRef } from 'react';
import '../vanilla/note-editor/note-editor.css';
import { PkvNoteEditor } from '../vanilla/note-editor/note-editor.js';

export function NoteEditor({ value = '', onSave, onDelete, placeholder = 'Add a note...', ...props }) {
  const ref = useRef(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (ref.current) {
      editorRef.current = new PkvNoteEditor(ref.current, {
        value,
        onSave,
        onDelete,
        placeholder,
      });
    }
    return () => {
      if (ref.current) {
        ref.current.innerHTML = '';
      }
    };
  }, []);

  return <div ref={ref} {...props} />;
}
