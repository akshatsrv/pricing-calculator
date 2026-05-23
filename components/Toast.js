'use client';
import { useState, useCallback } from 'react';
import { useApp } from './AppContext';

export function Toast() {
  return null; // handled by ToastProvider
}

let _showToast = null;
export function setToastFn(fn) { _showToast = fn; }
export function showToast(msg, type = 'default') {
  if (_showToast) _showToast(msg, type);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [visible, setVisible] = useState(false);

  const show = useCallback((msg, type = 'default') => {
    setToast({ msg, type });
    setVisible(true);
    setTimeout(() => setVisible(false), 2500);
  }, []);

  setToastFn(show);

  return (
    <>
      {children}
      <div className={`toast${visible ? ' show' : ''}`} id="save-toast">
        {toast?.msg}
      </div>
    </>
  );
}
