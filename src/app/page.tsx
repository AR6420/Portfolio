import Convergence from '@/components/Convergence';
import CopyCommand from '@/components/CopyCommand';
import NpmDownloads from '@/components/NpmDownloads';
import { FeedbackChart, HydraDiagram, PlatformLayers, Receipt } from '@/components/Diagrams';
import {
  ARC,
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  HERO,
  HYDRA,
  PERSON,
  REDTEAM,
  TESSOLVE,
  VOLUNTEERING,
} from '@/lib/content';
import { npmDownloads } from '@/lib/npm';

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="out" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    </a>
  );
}

export default async function Home() {
  const downloads = await npmDownloads();

  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>

      <header className="site wrap">
        <a className="name" href="#top">
          {PERSON.name}
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div className="hero">
          <div className="wrap opening" id="top">
            <h1>{HERO.headline}</h1>
            <div>
              <p>{HERO.intro}</p>
              <p className="proof">
                {HERO.proof}{' '}
                <a href={HYDRA.npm} target="_blank" rel="noopener noreferrer">
                  <NpmDownloads initial={downloads} /> npm downloads
                </a>
                .
              </p>
              <div className="actions">
                <a className="button" href="#work">
                  See the work
                </a>
                <a className="button quiet" href={PERSON.resume}>
                  Résumé (PDF)
                </a>
              </div>
            </div>
          </div>
          <Convergence />
        </div>

        <section className="tessolve" id="work" aria-labelledby="tessolve-title">
          <div className="wrap">
            <div className="heading">
              <h2 id="tessolve-title">{TESSOLVE.title}</h2>
              <div>
                <p className="meta">{TESSOLVE.meta}</p>
                <p className="lead">{TESSOLVE.summary}</p>
              </div>
            </div>
            <PlatformLayers />
            <dl className="figures four">
              {TESSOLVE.figures.map((figure) => (
                <div key={figure.value}>
                  <dt>{figure.label}</dt>
                  <dd>{figure.value}</dd>
                </div>
              ))}
            </dl>
            <p className="stack">{TESSOLVE.note}</p>
          </div>
        </section>

        <section className="hydra-band" aria-labelledby="hydra-title">
          <div className="wrap split">
            <div>
              <h2 id="hydra-title">{HYDRA.title}</h2>
              <p className="meta">{HYDRA.meta}</p>
              <p className="lead">{HYDRA.summary}</p>
              {HYDRA.decisions.map((decision) => (
                <p className="decision" key={decision}>
                  {decision}
                </p>
              ))}
              <CopyCommand command={HYDRA.command} />
              <p className="hosts">{HYDRA.hosts}</p>
              <p className="links">
                <Out href={HYDRA.github}>GitHub</Out>
                <Out href={HYDRA.npm}>npm</Out>
              </p>
            </div>
            <HydraDiagram />
          </div>
          <div className="wrap split results">
            <dl className="figures">
              <div>
                <dt>npm downloads</dt>
                <dd>
                  <a className="count" href={HYDRA.npm} target="_blank" rel="noopener noreferrer">
                    <NpmDownloads initial={downloads} />
                  </a>
                </dd>
              </div>
              {HYDRA.results.map((result) => (
                <div key={result.label}>
                  <dt>{result.label}</dt>
                  <dd>{result.value}</dd>
                </div>
              ))}
            </dl>
            <Receipt />
          </div>
        </section>

        <section className="redteam" aria-labelledby="redteam-title">
          <div className="wrap">
            <div className="heading">
              <h2 id="redteam-title">{REDTEAM.title}</h2>
              <div>
                <p className="meta">{REDTEAM.meta}</p>
                <p className="lead">{REDTEAM.summary}</p>
              </div>
            </div>
            <ul className="points">
              {REDTEAM.findings.map((finding) => (
                <li key={finding.title}>
                  <h3>{finding.title}</h3>
                  <p>{finding.text}</p>
                </li>
              ))}
            </ul>
            <p className="links">
              <Out href={REDTEAM.link}>Read the write-up on Kaggle</Out>
            </p>
          </div>
        </section>

        <section className="arc" aria-labelledby="arc-title">
          <div className="wrap split">
            <div>
              <h2 id="arc-title">{ARC.title}</h2>
              <p className="meta">{ARC.meta}</p>
              <p className="lead">{ARC.summary}</p>
              <p className="note">{ARC.note}</p>
              <p className="links">
                <Out href={ARC.link}>GitHub</Out>
              </p>
            </div>
            <FeedbackChart />
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="wrap">
            <h2 id="experience-title">Experience</h2>
            <ol>
              {EXPERIENCE.map((job) => (
                <li key={job.period}>
                  <p className="period">{job.period}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="meta">{job.place}</p>
                  </div>
                  <p>{job.text}</p>
                </li>
              ))}
            </ol>

            <div className="split record">
              <div>
                <h2>Credentials</h2>
                <ul className="credentials">
                  {CREDENTIALS.map((item) => (
                    <li key={item.title}>
                      {item.link ? (
                        <Out href={item.link}>{item.title}</Out>
                      ) : (
                        <span>{item.title}</span>
                      )}
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Education</h2>
                <ul className="credentials">
                  <li>
                    <span>{EDUCATION.degree}</span>
                    <p>{EDUCATION.school}</p>
                  </li>
                </ul>
                <h2 className="second">Volunteering</h2>
                <ul className="credentials">
                  <li>
                    <span>{VOLUNTEERING.role}</span>
                    <p>{VOLUNTEERING.place}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Let’s converge on something good.</h2>
          <a className="email" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
          <p className="links">
            <Out href={PERSON.linkedin}>LinkedIn</Out>
            <Out href={PERSON.github}>GitHub</Out>
            <a className="out" href={PERSON.resume}>
              Résumé (PDF)
            </a>
          </p>
          <p className="small">
            {PERSON.name}, {PERSON.location}
          </p>
        </div>
      </footer>
    </>
  );
}
