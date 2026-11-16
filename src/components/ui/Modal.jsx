import { useEffect, useRef } from 'react';
import './Modal.css';

/** Diálogo nativo controlado por la prop `open` */
export default function Modal({ open, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      {open && children}
    </dialog>
  );
}
