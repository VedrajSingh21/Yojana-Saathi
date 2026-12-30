import { useEffect, useRef } from 'react';

// Trap tab navigation within an open overlay, restore the opener on close.
export default function useDialogFocus(open, onClose) {
  const dialog = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open || !dialog.current) return;
    const previous = document.activeElement;
    const panel = dialog.current;
    const controls = () => Array.from(panel.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')).filter(el => el.getClientRects().length);
    const timer = requestAnimationFrame(() => (controls()[0] || panel).focus());
    const handler = event => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
      if (event.key !== 'Tab') return;
      const items = controls();
      if (!items.length) { event.preventDefault(); panel.focus(); return; }
      if (event.shiftKey && (document.activeElement === items[0] || !panel.contains(document.activeElement))) { event.preventDefault(); items.at(-1).focus(); }
      else if (!event.shiftKey && (document.activeElement === items.at(-1) || !panel.contains(document.activeElement))) { event.preventDefault(); items[0].focus(); }
    };
    document.addEventListener('keydown', handler);
    return () => {
      cancelAnimationFrame(timer);
      document.removeEventListener('keydown', handler);
      if (previous?.isConnected && document.activeElement === document.body) previous.focus();
      else if (previous?.isConnected && panel.contains(document.activeElement)) previous.focus();
    };
  }, [open]);
  return dialog;
}
