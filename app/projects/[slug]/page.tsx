import { projects } from "@/data/projects";
import { origin } from "@/lib/origin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Preview from "@/components/Preview";
import { ProjectLinks } from "@/components/Links";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary },
    alternates: origin ? { canonical: "/projects/" + p.slug } : undefined,
  };
}
export default async function Detail(props: Props) {
  const p = await project(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main id="content" className="wrap case">
      <Link href="/#work" className="textlink">
        <ArrowLeft size={18} /> All projects
      </Link>
      <article>
        <div className="project">
          <div>
            <div className="label">{p.category}</div>
            <h1>
              {p.title}
              <em>.</em>
            </h1>
            <p>{p.summary}</p>
            <div className="tags">
              {p.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <ProjectLinks project={p} detail />
          </div>
          <Preview project={p} />
        </div>
        <div className="feature">
          <div>
            {p.metric}
            <span className="label">{p.caption}</span>
          </div>
          <p>{p.problem}</p>
        </div>
        <section className="note">
          <h2>
            {p.slug === "alphasignal"
              ? "Forecast pipeline"
              : "Application architecture"}
          </h2>
          <ol>
            {p.architecture.map((step) => (
              <li key={step}>
                {step}
                <ArrowRight size={16} />
              </li>
            ))}
          </ol>
        </section>
        {p.notes.map(([title, body]) => (
          <section className="note" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
      <div className="case-invite">
        <h2>Have a similar project in mind?</h2>
        <Link className="button primary" href="/#services">
          Work with me <ArrowRight />
        </Link>
      </div>
      <footer>
        <Link href="/#work" className="textlink">
          <ArrowLeft size={17} /> All projects
        </Link>
        <Link href={"/projects/" + next.slug} className="textlink">
          {next.title} <ArrowRight size={17} />
        </Link>
      </footer>
    </main>
  );
}
