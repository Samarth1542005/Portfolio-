import { profile, socials } from "@/data/profile";
import { ArrowUpRight, Download } from "lucide-react";
import { Project } from "@/data/projects";
import Link from "next/link";

export function Socials() {
  return socials.map((s) => (
    <a
      className="textlink"
      key={s.label}
      href={s.url}
      rel="noopener noreferrer"
      target="_blank"
    >
      {s.label}
      <ArrowUpRight size={16} />
    </a>
  ));
}
export function Resume() {
  return (
    <a className="button" href={profile.resume} download>
      <Download size={18} /> Download résumé
    </a>
  );
}
export function ProjectLinks({
  project: p,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <div className="project-links">
      {!detail && (
        <Link href={"/projects/" + p.slug} className="button">
          Case study <ArrowUpRight />
        </Link>
      )}
      <a
        className={detail ? "button primary" : "textlink"}
        href={p.demo}
        rel="noopener noreferrer"
        target="_blank"
      >
        Live demo <ArrowUpRight />
      </a>
      <a
        className="textlink"
        href={p.repo}
        rel="noopener noreferrer"
        target="_blank"
      >
        GitHub <ArrowUpRight />
      </a>
    </div>
  );
}
