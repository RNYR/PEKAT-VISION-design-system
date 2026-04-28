import React, { useEffect, useRef } from 'react';
import '../vanilla/modal/modal.css';
import { PkvModal } from '../vanilla/modal/modal.js';

export function Modal({ isOpen, onClose, title, children, onOverlayClick, ...props }) {
  const ref = useRef(null);
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const onOverlayClickRef = useRef(onOverlayClick);

  useEffect(() => {
    onCloseRef.current = onClose;
    onOverlayClickRef.current = onOverlayClick;
  }, [onClose, onOverlayClick]);

  useEffect(() => {
    if (ref.current) {
      modalRef.current = new PkvModal(ref.current);
      const originalClose = modalRef.current.close.bind(modalRef.current);
      modalRef.current.close = () => {
        originalClose();
        if (onCloseRef.current) {
          onCloseRef.current();
        }
      };
    }
    return () => {
      if (modalRef.current) {
        modalRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (!modalRef.current) return;
    if (isOpen) {
      modalRef.current.open();
    } else {
      modalRef.current.close();
    }
  }, [isOpen]);

  return (
    <div
      className="pkv-modal"
      ref={ref}
      onClick={(e) => {
        if (e.target === e.currentTarget && onOverlayClickRef.current) {
          onOverlayClickRef.current();
        }
      }}
      {...props}
    >
      <div className="pkv-modal__box">
        {title && <h2 className="pkv-modal__title">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
