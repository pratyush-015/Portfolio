import { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ name, className, children, onClose, onKeyDown }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    const { body, documentElement } = document;
    const original = body.style.paddingRight;
    body.style.paddingRight = window.innerWidth - documentElement.clientWidth + "px";
    dialog.showModal();
    return () => {
      dialog.close();
      body.style.paddingRight = original;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={name}
      className={className}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-inner">
        <button type="button" aria-label="Close" className="close" onClick={onClose}>
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
