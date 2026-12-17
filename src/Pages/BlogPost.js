import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { posts, formatDate } from "./Blogs";

// Full page for one story, opened by clicking its headline on the Blogs page.
export default function BlogPost() {
  const { slug } = useParams();
  const index = posts.findIndex((p) => p.id === slug);
  const post = posts[index];

  if (!post) {
    return (
      <div className="max-w-3xl">
        <Link to="/blogs" className="text-xs font-bold text-j-muted hover:text-j-text">
          ← All news
        </Link>
        <h1 className="mt-8 font-display text-3xl font-bold">Story not found</h1>
        <p className="mt-3 text-sm leading-7 text-j-muted">This story may have dropped off the list.</p>
      </div>
    );
  }

  const newer = index > 0 ? posts[index - 1] : null;
  const older = index < posts.length - 1 ? posts[index + 1] : null;
  // Curated stories have a full write-up in `body`; feed stories only have a short excerpt.
  const paragraphs = post.body?.length ? post.body : post.summary ? [post.summary] : [];

  return (
    <article className="max-w-3xl">
      <Link to="/blogs" className="text-xs font-bold text-j-muted hover:text-j-text">
        ← All news
      </Link>

      <p className="mt-8 text-[10px] font-bold uppercase tracking-wider text-j-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {post.category}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-xs text-j-muted">Source: {post.source}</p>

      {paragraphs.length > 0 && (
        <div className="mt-8 flex flex-col gap-5 text-sm leading-7 text-j-muted">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}
      {!post.body && (
        <p className="mt-4 text-[11px] text-j-muted">Only a short excerpt is shown here. Open the original for the full story.</p>
      )}

      <a
        href={post.url}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded border border-[#d9c15e] bg-j-yellow px-4 text-xs font-bold text-[#24221a] hover:bg-j-yellowHover"
      >
        Read the full story at {post.source}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>

      <nav aria-label="More news" className="mt-10 flex justify-between gap-4 border-t border-j-line pt-6 text-xs font-bold">
        {older ? (
          <Link to={`/blogs/${older.id}`} className="max-w-[45%] truncate hover:underline">
            ← {older.title}
          </Link>
        ) : (
          <span />
        )}
        {newer ? (
          <Link to={`/blogs/${newer.id}`} className="max-w-[45%] truncate text-right hover:underline">
            {newer.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
