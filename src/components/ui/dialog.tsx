"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Use `open:` variants for display, or the closed dialog will show. */
  className?: string;
  children: ReactNode;
};

/** Modal native <dialog>: Esc and backdrop close it, focus returns to the opener. */
export function Dialog({ open, onClose, label, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  // Next hides routes instead of unmounting them: close so it is not open on return.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // a late event from a close that was followed by a reopen is ignored
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      // a click on the backdrop targets the dialog itself
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) onClose();
      }}
      className={cn("overflow-hidden bg-white p-0 text-body shadow-popup", className)}
    >
      {children}
    </dialog>
  );
}
