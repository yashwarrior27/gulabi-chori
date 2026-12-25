import React, { useEffect, useRef } from 'react';
import BootstrapModal from 'bootstrap/js/dist/modal';

// Bootstrap supplies focus trapping, Escape handling, and backdrop behavior.
export default function Modal({ open, onClose, label, className = '', children }) {
  const element = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const node = element.current;
    const previousFocus = document.activeElement;
    const instance = new BootstrapModal(node);
    const handleHidden = () => close.current();
    node.addEventListener('hidden.bs.modal', handleHidden);
    instance.show();
    return () => {
      node.removeEventListener('hidden.bs.modal', handleHidden);
      instance.hide();
      instance.dispose();
      previousFocus?.focus();
    };
  }, [open]);

  return <div ref={element} className={`modal ${className}`} tabIndex={-1} aria-label={label}>{children}</div>;
}
