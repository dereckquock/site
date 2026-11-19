"use client";

// The original demos used Reach UI's Dialog; these use the native <dialog> to show the same three behaviours.
import { useRef, type ReactNode, type RefObject } from "react";
import s from "./demos.module.css";

function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return { ref, open: () => ref.current?.showModal(), close: () => ref.current?.close() };
}

export function BasicModal() {
  const { ref, open, close } = useDialog();

  return (
    <div className={s.demo}>
      <button onClick={open}>Show Dialog</button>
      <dialog ref={ref} className={s.modal} aria-label="basic" onClick={(e) => e.target === ref.current && close()}>
        <p>This is a basic modal</p>
        <button onClick={close}>OK</button>
      </dialog>
    </div>
  );
}

function Sheet({ dialogRef, label, preventCloseOnESC, children }: { dialogRef: RefObject<HTMLDialogElement | null>; label: string; preventCloseOnESC?: boolean; children: ReactNode }) {
  return (
    <dialog ref={dialogRef} className={s.sheet} aria-label={label} onCancel={(e) => preventCloseOnESC && e.preventDefault()}>
      <article>
        <header className={s.sheetHeader}>
          <h2>
            <span role="img" aria-label="doge" style={{ marginRight: "1rem" }}>
              🐶
            </span>
            Modal Title
          </h2>
        </header>
        {children}
      </article>
    </dialog>
  );
}

const lorem =
  "Pariatur exercitation dolor mollit ad dolor irure pariatur qui qui excepteur cupidatat occaecat dolore. Irure reprehenderit aliquip laborum incididunt sunt aliquip nisi in cillum. Velit aliquip sint quis ut quis tempor voluptate fugiat nulla.";

export function ComplexModal() {
  const { ref, open, close } = useDialog();

  return (
    <div className={s.demo}>
      <button onClick={open}>Show Complex Modal</button>
      <Sheet dialogRef={ref} label="complex" preventCloseOnESC>
        <p>{lorem}</p>
        <button style={{ width: "100%" }} onClick={close}>
          OK
        </button>
      </Sheet>
    </div>
  );
}

export function SimplerModal() {
  const { ref, open, close } = useDialog();

  return (
    <div className={s.demo}>
      <button onClick={open}>Show Simpler Modal</button>
      <Sheet dialogRef={ref} label="simpler">
        <p>{lorem}</p>
        <button style={{ width: "100%" }} onClick={close}>
          OK
        </button>
      </Sheet>
    </div>
  );
}
