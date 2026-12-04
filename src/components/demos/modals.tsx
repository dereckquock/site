'use client';

// The original demos used Reach UI's Dialog; these use the native <dialog> to show the same three behaviours.
import { type ReactNode, type RefObject, useRef } from 'react';

import s from './demos.module.css';

export function BasicModal() {
	const { close, open, ref } = useDialog();

	return (
		<div className={s.demo}>
			<button onClick={open}>Show Dialog</button>
			<dialog
				aria-label="basic"
				className={s.modal}
				onClick={(e) => e.target === ref.current && close()}
				ref={ref}
			>
				<p>This is a basic modal</p>
				<button onClick={close}>OK</button>
			</dialog>
		</div>
	);
}

function Sheet({
	children,
	dialogRef,
	label,
	preventCloseOnESC,
}: {
	children: ReactNode;
	dialogRef: RefObject<HTMLDialogElement | null>;
	label: string;
	preventCloseOnESC?: boolean;
}) {
	return (
		<dialog
			aria-label={label}
			className={s.sheet}
			onCancel={(e) => preventCloseOnESC && e.preventDefault()}
			ref={dialogRef}
		>
			<article>
				<header className={s.sheetHeader}>
					<h2>
						<span aria-label="doge" role="img" style={{ marginRight: '1rem' }}>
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

function useDialog() {
	const ref = useRef<HTMLDialogElement>(null);
	return {
		close: () => ref.current?.close(),
		open: () => ref.current?.showModal(),
		ref,
	};
}

const lorem =
	'Pariatur exercitation dolor mollit ad dolor irure pariatur qui qui excepteur cupidatat occaecat dolore. Irure reprehenderit aliquip laborum incididunt sunt aliquip nisi in cillum. Velit aliquip sint quis ut quis tempor voluptate fugiat nulla.';

export function ComplexModal() {
	const { close, open, ref } = useDialog();

	return (
		<div className={s.demo}>
			<button onClick={open}>Show Complex Modal</button>
			<Sheet dialogRef={ref} label="complex" preventCloseOnESC>
				<p>{lorem}</p>
				<button onClick={close} style={{ width: '100%' }}>
					OK
				</button>
			</Sheet>
		</div>
	);
}

export function SimplerModal() {
	const { close, open, ref } = useDialog();

	return (
		<div className={s.demo}>
			<button onClick={open}>Show Simpler Modal</button>
			<Sheet dialogRef={ref} label="simpler">
				<p>{lorem}</p>
				<button onClick={close} style={{ width: '100%' }}>
					OK
				</button>
			</Sheet>
		</div>
	);
}
