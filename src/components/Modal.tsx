import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  titleId: string;
  onClose: () => void;
  children: ReactNode;
  /** Se true, un clic sul backdrop (fuori dalla card) chiude la modale. */
  closeOnBackdrop?: boolean;
}

export function Modal({
  titleId,
  onClose,
  children,
  closeOnBackdrop = false,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="wf-modal"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={
        closeOnBackdrop
          ? (event) => {
              // chiude solo se il clic è sul backdrop (l'elemento dialog stesso),
              // non su un figlio (la card e i suoi controlli)
              if (event.target === ref.current) onClose();
            }
          : undefined
      }
    >
      <div className="wf-modal__card">{children}</div>
    </dialog>
  );
}
