import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RememberSection } from "@/components/remember-section";
import { hostedPosts } from "@/content/posts";
import { SECTIONS } from "@/content/site";
import { formatPostDate } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return hostedPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = hostedPosts().find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = hostedPosts().find((p) => p.slug === slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/posts/${slug}.mdx`);

  return (
    <article>
      <header className="section-head">
        <RememberSection index={SECTIONS.findIndex((s) => s.id === "writing")} />
        <p className="mono">
          <Link href="/writing" className="back">
            ← writing
          </Link>{" "}
          · {formatPostDate(post.date)} · {post.minutes} min read
        </p>
        <h1 className="display" style={{ fontSize: "clamp(38px, 7vw, 68px)" }}>
          {post.title}
        </h1>
        <p>{post.description}</p>
      </header>
      <div className="prose">
        <Body />
      </div>
    </article>
  );
}
