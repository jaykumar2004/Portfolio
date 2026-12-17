import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import news from "../data/news.json";

// Stories come from src/data/news.json, which scripts/update-news.mjs refreshes every day.
export const posts = [...news.items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const formatDate = (iso) =>
  new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function Blogs() {
  return (
    <div>
      <SectionHeading
        eyebrow="LATEST TECH NEWS"
        title="What's happening in tech."
        description="Headlines from across the tech press, refreshed every day. Click a headline to read its page."
      />
      <ul className="border-t border-j-line">
        {posts.map((post) => (
          <li key={post.id} className="border-b border-j-line">
            <article className="px-2 py-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-j-muted">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {post.category} · {post.source}
              </p>
              <h2 className="mt-1 font-display text-base font-bold">
                <Link to={`/blogs/${post.id}`} className="underline-offset-4 hover:underline">
                  {post.title}
                </Link>
              </h2>
              {post.summary && <p className="mt-1 text-xs leading-5 text-j-muted">{post.summary}</p>}
            </article>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-j-muted">
        Last updated {formatDate(news.updatedAt)}. Each story links to its original source.
      </p>
    </div>
  );
}
