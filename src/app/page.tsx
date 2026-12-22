import type { CSSProperties } from 'react';
import { CrowdArt, FilterArt, HydraArt, PlatformArt } from '@/components/Art';
import Convergence from '@/components/Convergence';
import { CardGlow, PrismField } from '@/components/Effects';
import NpmDownloads from '@/components/NpmDownloads';
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  FIGURES,
  HERO,
  NPM_PACKAGE,
  PERSON,
  PROJECTS,
  STATEMENT,
  VOLUNTEERING,
} from '@/lib/content';
import { npmDownloads } from '@/lib/npm';

const outside = { target: '_blank', rel: 'noopener noreferrer' };

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** The name, letter by letter, so each one can drift away as the page scrolls. */
function Name() {
  let index = 0;
  const count = PERSON.name.replace(' ', '').length;
  return (
    <h1>
      <span className="hidden">{PERSON.name}</span>
      <span aria-hidden="true">
        {PERSON.name
          .toUpperCase()
          .split(' ')
          .map((word) => (
            <span className="word" key={word}>
              {word.split('').map((letter, i) => {
                const n = index++;
                const angle = (n / count) * Math.PI * 2;
                const style = {
                  '--n': n,
                  '--dx': `${Math.round(Math.cos(angle) * 34)}vw`,
                  '--dy': `${Math.round(Math.sin(angle) * 34)}vh`,
                  '--turn': `${((n * 47) % 120) - 60}deg`,
                } as CSSProperties;
                return (
                  <span className="letter" key={i} style={style}>
                    {letter}
                  </span>
                );
              })}
            </span>
          ))}
      </span>
    </h1>
  );
}

function Card({
  project,
  children,
}: {
  project: (typeof PROJECTS)[keyof typeof PROJECTS];
  children: React.ReactNode;
}) {
  return (
    <article className="card">
      {children}
      <h3>{project.title}</h3>
      <p className="meta">{project.meta}</p>
      <p>{project.text}</p>
      {project.links.length > 0 && (
        <p className="links">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-label={`${project.title} on ${link.label}`}
              {...outside}
            >
              {link.label} <Arrow />
            </a>
          ))}
        </p>
      )}
    </article>
  );
}

export default async function Home() {
  const downloads = await npmDownloads();

  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <header>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <PrismField />
          <Name />
          <p>{HERO.line}</p>
          <div className="buttons">
            <a className="button main" href="#work">
              See my work
            </a>
            <a className="button" href={PERSON.resume}>
              Résumé
            </a>
          </div>
        </section>

        <section className="statement">
          <h2>
            {STATEMENT.headline
              .split('*')
              .map((part, i) => (i % 2 ? <em key={part}>{part}</em> : part))}
          </h2>
          <Convergence />
          <p>{STATEMENT.caption}</p>
          <dl className="wrap">
            {FIGURES.map((figure) => (
              <div key={figure.value}>
                <dt>{figure.label}</dt>
                <dd>{figure.value}</dd>
              </div>
            ))}
            <div>
              <dt>Hail Hydra npm downloads</dt>
              <dd>
                <a href={`https://www.npmjs.com/package/${NPM_PACKAGE}`} {...outside}>
                  <NpmDownloads initial={downloads} />
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="work wrap" id="work">
          <h2>Featured work</h2>
          <div className="cards">
            <Card project={PROJECTS.tessolve}>
              <PlatformArt />
            </Card>
            <Card project={PROJECTS.hydra}>
              <HydraArt />
            </Card>
            <Card project={PROJECTS.redteam}>
              <FilterArt />
            </Card>
            <Card project={PROJECTS.arc}>
              <CrowdArt />
            </Card>
          </div>
        </section>

        <section className="about wrap" id="about">
          <div>
            <h2>Experience</h2>
            <ul>
              {EXPERIENCE.map((job) => (
                <li key={job.period}>
                  <strong>{job.role}</strong>
                  <span>{job.place}</span>
                  <span className="period">{job.period}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Credentials</h2>
            <ul>
              {CREDENTIALS.map((item) => (
                <li key={item.title}>
                  {'link' in item ? (
                    <a href={item.link} {...outside}>
                      {item.title} <Arrow />
                    </a>
                  ) : (
                    <strong>{item.title}</strong>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Education</h2>
            <ul>
              <li>
                <strong>{EDUCATION.title}</strong>
                <span>{EDUCATION.place}</span>
              </li>
            </ul>
          </div>
          <div>
            <h2>Volunteering</h2>
            <ul>
              <li>
                <strong>{VOLUNTEERING.title}</strong>
                <span>{VOLUNTEERING.place}</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>Let’s converge on something good.</h2>
        <div className="buttons">
          <a className="button main" href={`mailto:${PERSON.email}`}>
            Email me
          </a>
          <a className="button" href={PERSON.linkedin} {...outside}>
            LinkedIn
          </a>
          <a className="button" href={PERSON.github} {...outside}>
            GitHub
          </a>
          <a className="button" href={PERSON.resume}>
            Résumé
          </a>
        </div>
        <p>{PERSON.email}</p>
      </footer>
      <CardGlow />
    </>
  );
}
