import { type MDXComponents } from 'mdx/types';

const components: MDXComponents = {
	a: ({ children, href = '', ...rest }) => (
		<a
			href={href}
			{...(/^https?:/.test(href)
				? { rel: 'noreferrer', target: '_blank' }
				: {})}
			{...rest}
		>
			{children}
		</a>
	),
	// Post images are plain files in /public or remote GIFs, sized by the prose styles.
	// eslint-disable-next-line @next/next/no-img-element
	img: (props) => <img loading="lazy" {...props} />,
};

export function useMDXComponents(): MDXComponents {
	return components;
}
