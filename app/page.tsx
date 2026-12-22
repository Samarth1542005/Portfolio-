import { origin } from "@/lib/origin";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Services from "@/components/Services";
import {
  profile,
  internship,
  highlights,
  education,
  enquiry,
} from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectLinks, Resume, Socials } from "@/components/Links";
import CopyEmail from "@/components/CopyEmail";
import Preview from "@/components/Preview";
import Stamp from "@/components/Stamp";
import Art from "@/components/Art";
import Skills from "@/components/Skills";
import Activity from "@/components/Activity";
import Reveal from "@/components/Reveal";
export const metadata = origin ? { alternates: { canonical: "/" } } : {};
function Heading({ index, title }: { index: string; title: string }) {
  return (
    <div className="heading">
      <span className="number">{index}.</span>
      <h2>{title}</h2>
    </div>
  );
}
export default function Home() {
  const [first, last] = profile.name.split(" ");
  return (
    <main id="content">
      <section id="home" className="hero">
        <div className="stage">
          <div className="identity">
            <div className="eyebrow">
              <span className="tape-title">Full-stack developer</span>
              <span className="college">+ AI</span>
            </div>
            <h1>
              {first}
              <br />
              <em>{last}.</em>
              <svg viewBox="0 0 350 34" aria-hidden="true">
                <path
                  d="M5 29Q143 -2 343 10Q230 10 87 26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </h1>
            <div className="support">
              <p>
                I build <mark>custom web apps</mark> for teams juggling
                bookings, spreadsheets and scattered data.
              </p>
              <div className="actions">
                <a className="button primary" href="#work">
                  Explore my work <ArrowDown />
                </a>
                <a className="textlink discuss" href="#contact">
                  Discuss a project <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
          <Art />
        </div>
      </section>
      <div className="wrap">
        <section id="work" className="block-section">
          <Heading index="01" title="Selected work" />
          {projects.map((p, i) => (
            <Reveal key={p.slug} className="project">
              <Preview project={p} />
              <div>
                <div className="label">
                  0{i + 1} <span>/</span> {p.category}
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ProjectLinks project={p} />
              </div>
            </Reveal>
          ))}
        </section>
        <section id="experience" className="block-section folder">
          <Heading index="02" title="Behind the scenes" />
          <Reveal className="internship">
            <div>
              <div className="label">
                {internship.dates} / {internship.location}
              </div>
              <h3>{internship.company}</h3>
              <p>{internship.role}</p>
              <Image
                alt="NexFellow developer platform"
                src="/work/nex.webp"
                width={1440}
                height={960}
                sizes="(max-width: 720px) 90vw, 460px"
              />
            </div>
            <div>
              {internship.teams.map((t) => (
                <div key={t.name} className="team">
                  <h4>
                    {t.url ? (
                      <a href={t.url} target="_blank" rel="noopener noreferrer">
                        {t.name}
                        <ArrowUpRight />
                      </a>
                    ) : (
                      t.name
                    )}
                  </h4>
                  <p>{t.summary}</p>
                  <div className="tags">
                    {t.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="services" className="block-section">
          <Heading index="03" title="Work with me" />
          <Services />
        </section>
        <section id="about" className="block-section">
          <Heading index="04" title="About me" />
          <Reveal className="about">
            <div className="sketch">
              <Image
                alt="An ink illustration of Pune’s Shaniwar Wada"
                src="/pune.webp"
                width={2172}
                height={724}
              />
              <span>Shaniwar Wada, Pune</span>
            </div>
            <div>
              <p>{profile.bio}</p>
              <Resume />
            </div>
          </Reveal>
          <p className="study-line">{education}</p>
          <dl className="highlights">
            {highlights.map(([value, label]) => (
              <div key={value}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <details>
            <summary>Technical skills &amp; where I’ve used them</summary>
            <Skills />
          </details>
          <details>
            <summary>Recent GitHub activity</summary>
            <Activity />
          </details>
        </section>
        <section id="contact" className="block-section">
          <Stamp />
          <div className="label">05. Get in touch</div>
          <h2>
            Drop me <em>a line.</em>
          </h2>
          <svg
            aria-hidden="true"
            className="letter"
            viewBox="0 0 350 200"
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              strokeDasharray="6 7"
              d="M8 170c115 27 180-88 112-72-66 16 21 144 153-9"
            />
            <path
              strokeWidth="3"
              stroke="var(--accent)"
              d="M237 59 339 12l-36 101-22-34-18 14 2-23-28-11zm28 11 74-58-58 67m-18 14 18-14"
            />
          </svg>
          <p className="invite">
            Tell me what you’re building, who it’s for and where you’re stuck. A
            rough sketch is plenty.
          </p>
          <a className="button primary enquiry" href={enquiry(-1)}>
            Tell me about your project <ArrowUpRight />
          </a>
          <CopyEmail />
          <div className="flex flex-wrap items-center gap-6">
            <Resume />
            <Socials />
          </div>
        </section>
        <footer>
          <span>Designed &amp; engineered by {profile.name}.</span>
          <a className="textlink" href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </main>
  );
}
