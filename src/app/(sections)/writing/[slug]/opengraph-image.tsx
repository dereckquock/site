import { hostedPosts } from '@/content/posts';
import { formatPostDate } from '@/lib/format';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og';

export const alt = 'Writing by Dereck Quock';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
	return hostedPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = hostedPosts().find((p) => p.slug === slug);
	return renderOgImage({
		description: post?.description ?? '',
		kicker: post ? `writing · ${formatPostDate(post.date)}` : 'writing',
		title: post?.title ?? 'Writing',
	});
}
