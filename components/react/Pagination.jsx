import React, { useEffect, useRef } from 'react';
import '../vanilla/pagination/pagination.css';
import { PkvPagination } from '../vanilla/pagination/pagination.js';

export function Pagination({
  currentPage = 1,
  pageSize = 25,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
  ...props
}) {
  const ref = useRef(null);
  const instRef = useRef(null);
  const onPageChangeRef = useRef(onPageChange);
  const onPageSizeChangeRef = useRef(onPageSizeChange);

  useEffect(() => {
    onPageChangeRef.current = onPageChange;
    onPageSizeChangeRef.current = onPageSizeChange;
  }, [onPageChange, onPageSizeChange]);

  useEffect(() => {
    if (ref.current) {
      if (instRef.current) {
        ref.current.innerHTML = '';
      }
      instRef.current = new PkvPagination(ref.current, {
        currentPage,
        pageSize,
        totalItems,
        onPageChange: (page) => {
          if (onPageChangeRef.current) onPageChangeRef.current(page);
        },
        onPageSizeChange: (size) => {
          if (onPageSizeChangeRef.current) onPageSizeChangeRef.current(size);
        },
      });
    }
    return () => {
      if (ref.current) {
        ref.current.innerHTML = '';
      }
    };
  }, [currentPage, pageSize, totalItems]);

  return <div className="pkv-pagination" ref={ref} {...props} />;
}
