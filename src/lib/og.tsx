import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const OG_SIZE = { height: 630, width: 1200 };
export const OG_CONTENT_TYPE = 'image/png';

const fontDir = join(process.cwd(), 'src/assets/fonts');
const [display, mono] = await Promise.all([
	readFile(join(fontDir, 'LibreBaskerville-BoldItalic.ttf')),
	readFile(join(fontDir, 'DMMono-Regular.ttf')),
]);

const C = {
	amber: '#f0a83c',
	cream: '#f4e7d0',
	cup: '#04130b',
	green: '#3f9a5f',
	ink: '#17452c',
	muted: '#5f7b69',
	rough: '#1c5636',
	rule: 'rgba(23, 69, 44, 0.22)',
};

type OgCard = {
	description: string;
	/** Small mono line above the title, e.g. "02 / 05 · projects". */
	kicker: string;
	title: string;
};

/** The shared look for every Open Graph image: cream card, putting green on the right. */
export function renderOgImage({ description, kicker, title }: OgCard) {
	return new ImageResponse(
		<div
			style={{
				background: C.cream,
				color: C.ink,
				display: 'flex',
				height: '100%',
				width: '100%',
			}}
		>
			<div
				style={{
					display: 'flex',
					flex: 1,
					flexDirection: 'column',
					justifyContent: 'space-between',
					padding: '64px 56px 56px 72px',
				}}
			>
				<div
					style={{
						color: C.muted,
						display: 'flex',
						fontFamily: 'DM Mono',
						fontSize: 26,
						letterSpacing: 1,
						textTransform: 'lowercase',
					}}
				>
					{kicker}
				</div>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
					<div
						style={{
							fontFamily: 'Libre Baskerville',
							fontSize: titleSize(title),
							fontStyle: 'italic',
							fontWeight: 700,
							letterSpacing: -1,
							lineHeight: 1.08,
						}}
					>
						{title}
					</div>
					<div
						style={{
							color: C.muted,
							fontFamily: 'DM Mono',
							fontSize: 26,
							lineHeight: 1.45,
							maxWidth: 720,
						}}
					>
						{description}
					</div>
				</div>
				<div
					style={{
						alignItems: 'center',
						borderTop: `2px solid ${C.rule}`,
						display: 'flex',
						fontFamily: 'DM Mono',
						fontSize: 24,
						justifyContent: 'space-between',
						paddingTop: 22,
					}}
				>
					<span>dereck quock</span>
					<span style={{ color: C.muted }}>dereck.here</span>
				</div>
			</div>
			<Green />
		</div>,
		{
			...OG_SIZE,
			fonts: [
				{
					data: display,
					name: 'Libre Baskerville',
					style: 'italic',
					weight: 700,
				},
				{ data: mono, name: 'DM Mono', style: 'normal', weight: 400 },
			],
		},
	);
}

/** The site icon's green, cup, and ball, drawn large down the right edge. */
function Green() {
	return (
		<div
			style={{
				background: C.rough,
				display: 'flex',
				height: '100%',
				width: 300,
			}}
		>
			<svg height="630" viewBox="0 0 300 630" width="300">
				<ellipse cx="170" cy="330" fill={C.green} rx="210" ry="250" />
				<line
					stroke={C.cream}
					strokeWidth="5"
					x1="120"
					x2="120"
					y1="200"
					y2="372"
				/>
				<path d="M123 200 L188 222 L123 244 Z" fill={C.amber} />
				<ellipse cx="120" cy="380" fill={C.cup} rx="30" ry="14" />
				<circle cx="196" cy="470" fill={C.cream} r="20" />
			</svg>
		</div>
	);
}

function titleSize(title: string) {
	if (title.length <= 14) return 108;
	if (title.length <= 32) return 84;
	if (title.length <= 52) return 66;
	return 56;
}
