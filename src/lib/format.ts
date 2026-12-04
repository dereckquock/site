/** "2020-05-15" -> "may 15, 2020", without letting the server's timezone shift the day. */
export function formatPostDate(iso: string): string {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(Date.UTC(y, m - 1, d))
		.toLocaleDateString('en-US', {
			day: 'numeric',
			month: 'short',
			timeZone: 'UTC',
			year: 'numeric',
		})
		.toLowerCase();
}
