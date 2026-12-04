"use client";

import { useEffect, useMemo, useState } from "react";

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  pushed_at: string | null;
};

const USERNAME = "AbhishekRGoud";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(value));
}

export function GithubProjects() {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
        return response.json() as Promise<GithubRepo[]>;
      })
      .then((data) => {
        setRepos(data
          .filter((repo) => !repo.archived)
          .sort((a, b) => new Date(b.pushed_at || b.updated_at).getTime() - new Date(a.pushed_at || a.updated_at).getTime()));
      })
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError(true);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  const recent = useMemo(() => repos.slice(0, 6), [repos]);

  return (
    <div className="repository-area">
      <div className="repository-status">
        <span className="live-dot" />
        <span>{loading ? "CONNECTING TO GITHUB" : error ? "GITHUB API UNAVAILABLE" : `${repos.length} PUBLIC REPOSITORIES FOUND`}</span>
        <a href={`https://github.com/${USERNAME}?tab=repositories`} target="_blank" rel="noreferrer">VIEW ALL <span>↗</span></a>
      </div>

      {loading ? (
        <div className="repo-grid" aria-label="Loading GitHub repositories">
          {Array.from({ length: 3 }).map((_, index) => <div className="repo-skeleton" key={index} />)}
        </div>
      ) : error ? (
        <div className="repo-empty">
          <p>Could not load public repositories right now.</p>
          <a href={`https://github.com/${USERNAME}?tab=repositories`} target="_blank" rel="noreferrer">Open GitHub profile ↗</a>
        </div>
      ) : recent.length === 0 ? (
        <div className="repo-empty">No public repositories are available yet.</div>
      ) : (
        <div className="repo-grid">
          {recent.map((repo, index) => (
            <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
              <div className="repo-card-top">
                <span className="repo-index">0{index + 1} / PUBLIC REPOSITORY</span>
                <span className="repo-arrow">↗</span>
              </div>
              <h3>{repo.name.replaceAll("-", " ").replaceAll("_", " ")}</h3>
              <p>{repo.description || "Public repository — open the project to inspect its code, history, and documentation."}</p>
              <div className="repo-meta">
                <span>{repo.language || "Source"}</span>
                <span>{repo.fork ? "Fork / upstream-based" : "Repository"}</span>
                <span>Updated {formatDate(repo.pushed_at || repo.updated_at)}</span>
              </div>
              <div className="repo-bottom"><span>OPEN REPOSITORY</span><span>↗</span></div>
            </a>
          ))}
        </div>
      )}
      <p className="repo-footnote">Live public GitHub metadata. Forks are labelled separately; public visibility does not imply sole authorship.</p>
    </div>
  );
}
