import { useContext } from 'react';
import { ToastContext } from '../context/ToastContext';

export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error('useToast debe usarse dentro de <ToastProvider>');
  return showToast;
}
