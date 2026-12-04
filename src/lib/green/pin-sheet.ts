/** The Pin Sheet is keyed by the visitor's local calendar date, so the Green changes daily. */
export function pinSheetId(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function pinSheetLabel(date: Date): string {
	const text = date.toLocaleDateString('en-US', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	});
	return `pin sheet · ${text.toLowerCase()}`;
}
