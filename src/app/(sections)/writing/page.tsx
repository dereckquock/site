import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { POSTS } from "@/content/posts";
import { formatPostDate } from "@/lib/format";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <>
      <SectionHead id="writing" />
      <ul className="plain-list">
        {POSTS.map((post) => (
          <li key={post.slug} className="row">
            <span className="mono">{formatPostDate(post.date)}</span>
            <div>
              <h2>
                {post.externalUrl ? (
                  <a href={post.externalUrl} target="_blank" rel="noreferrer">
                    {post.title} ↗
                  </a>
                ) : (
                  <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                )}
              </h2>
              <p>{post.description}</p>
              <p className="mono tags">{post.externalUrl ? new URL(post.externalUrl).hostname : `${post.minutes} min read`}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
