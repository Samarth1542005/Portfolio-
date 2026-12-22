"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { skills, projects } from "@/data/projects";
import { internship } from "@/data/profile";
export default function Skills() {
  const [filter, choose] = useState("");
  const sources = [
    ...projects.map((p) => ({
      name: p.title,
      url: "/projects/" + p.slug,
      stack: p.stack,
    })),
    ...internship.teams.map((p) => ({
      name: p.name,
      url: "/#experience",
      stack: p.stack,
    })),
  ];
  const matches = sources.filter((p) => !filter || p.stack.includes(filter));
  return (
    <div className="skills">
      <div>
        {skills.map(({ category, items }) => (
          <div className="group-row" key={category}>
            <h3>{category}</h3>
            <div className="flex gap-2 flex-wrap">
              {items.map((t) =>
                sources.some((p) => p.stack.includes(t)) ? (
                  <button
                    key={t}
                    aria-pressed={filter === t}
                    onClick={() => choose(filter === t ? "" : t)}
                  >
                    {t}
                  </button>
                ) : (
                  <span key={t}>{t}</span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="matches" aria-live="polite">
        <div className="label">
          {filter ? filter + " / Used in" : "Select an outlined tool to filter"}
        </div>
        {matches.map((p) => (
          <Link key={p.name} href={p.url}>
            {p.name}
            <ArrowUpRight />
          </Link>
        ))}
        {filter && (
          <button className="textlink" onClick={() => choose("")}>
            Show all
          </button>
        )}
      </div>
    </div>
  );
}
