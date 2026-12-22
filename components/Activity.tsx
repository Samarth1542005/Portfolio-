"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
type Repo = { name: string; language?: string; stargazers_count?: number };
type State = string | Repo[];
let cache: { time: number; repos: Repo[] } | undefined;
export default function Activity() {
  const [state, set] = useState<State>("Loading public repositories…");
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      if (cache && Date.now() - cache.time < 600000) return set(cache.repos);
      try {
        const response = await fetch(
          "https://api.github.com/users/" +
            encodeURIComponent(profile.github) +
            "/repos?sort=updated&per_page=4",
          { signal: controller.signal },
        );
        if ([403, 429].includes(response.status))
          return set("GitHub requests are limited right now.");
        if (!response.ok) throw Error();
        const repos: Repo[] = await response.json();
        if (
          !Array.isArray(repos) ||
          repos.some((r) => typeof r.name !== "string")
        )
          throw Error();
        cache = { time: Date.now(), repos };
        set(repos);
      } catch {
        if (!controller.signal.aborted)
          set("GitHub activity is temporarily unavailable.");
      }
    }
    const timeout = setTimeout(() => {
      controller.abort();
      set("GitHub took too long to respond.");
    }, 8000);
    load().finally(() => clearTimeout(timeout));
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);
  const url = "https://github.com/" + encodeURIComponent(profile.github);
  return (
    <div className="matches" aria-live="polite">
      {typeof state === "string"
        ? state
        : !state.length
          ? "No public repositories yet."
          : state.map((r) => (
              <a key={r.name} href={url + "/" + encodeURIComponent(r.name)}>
                {r.name}
                <small>
                  {r.language}{" "}
                  {typeof r.stargazers_count === "number" &&
                    r.stargazers_count + " stars"}
                </small>
              </a>
            ))}
      <a className="accent" href={url}>
        View GitHub profile
      </a>
    </div>
  );
}
