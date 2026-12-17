import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const USER = "jaykumar2004";

// Loads the latest public repositories from the GitHub API (no login needed).
export default function GitHubActivity() {
  const [repos, setRepos] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
        return res.json();
      })
      .then((data) => setRepos(data.filter((repo) => !repo.fork)))
      .catch((err) => {
        if (err.name !== "AbortError") setError(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <section aria-labelledby="github-heading" className="rounded-lg border border-j-line bg-j-surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 id="github-heading" className="font-display text-xl font-bold">
          Latest on GitHub
        </h3>
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-bold text-j-muted hover:text-j-text"
        >
          Profile <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {error && <p className="mt-4 text-xs text-j-muted">Couldn't load repositories right now. Use the profile link above.</p>}
      {!error && !repos && <p className="mt-4 text-xs text-j-muted">Loading repositories…</p>}
      {repos && repos.length === 0 && <p className="mt-4 text-xs text-j-muted">No public repositories yet.</p>}

      {repos && repos.length > 0 && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="block h-full rounded border border-j-line bg-j-bg p-4 hover:bg-j-hover">
                <span className="block text-sm font-bold">{repo.name}</span>
                <span className="mt-1 block text-xs leading-5 text-j-muted">{repo.description || "No description"}</span>
                <span className="mt-3 flex gap-3 text-[10px] font-bold text-j-muted">
                  {repo.language && <span>{repo.language}</span>}
                  <span>★ {repo.stargazers_count}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
