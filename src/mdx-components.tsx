import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  a: ({ href = "", children, ...rest }) => (
    <a href={href} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {})} {...rest}>
      {children}
    </a>
  ),
  // Post images are plain files in /public or remote GIFs, sized by the prose styles.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  img: (props) => <img loading="lazy" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
