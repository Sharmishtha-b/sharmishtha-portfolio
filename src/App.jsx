import { useEffect, useRef, useState } from "react";
import { education, extras, firstBuild, links, mainProjects, pwc, pwcIntro, side, skills, undergrad, unfinished } from "./data";
import { moods } from "./moods";

const out = { target: "_blank", rel: "noreferrer" };

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A messy pile that sorts itself into columns. Decoration: the page works without it. */
function Beads({ colours }) {
  const canvas = useRef(null), beads = useRef(null), latest = useRef(colours);
  useEffect(() => {
    let gone = false;
    import("./beads")
      .then(({ startBeads }) => { if (!gone) beads.current = startBeads(canvas.current, { calm: still(), colours: latest.current }); })
      .catch(() => {});
    return () => { gone = true; beads.current?.stop(); beads.current = null; };
  }, []);
  useEffect(() => {
    if (latest.current === colours) return;
    latest.current = colours;
    beads.current?.recolour(colours);
  }, [colours]);
  return <canvas ref={canvas} aria-hidden="true" />;
}

/* The name. Each letter hops when you point at it. */
const Name = ({ children }) => (
  <h1 aria-label={children}>
    {children.split(" ").map((word) => <span key={word} className="word" aria-hidden="true">{[...word].map((l, i) => <span key={i}>{l}</span>)}</span>)}
  </h1>
);

/* Mood lighting, remembered for the next visit. */
function useMood() {
  const [n, setN] = useState(() => { try { return Math.max(0, moods.findIndex((m) => m.id === localStorage.getItem("mood"))); } catch { return 0; } });
  useEffect(() => {
    document.documentElement.dataset.mood = moods[n].id;
    try { localStorage.setItem("mood", moods[n].id); } catch { /* private window */ }
  }, [n]);
  return [moods[n], () => setN((n + 1) % moods.length)];
}

/* Adds .in to each .plop the first time it scrolls into view. */
function usePlops() {
  useEffect(() => {
    if (still()) return;
    document.documentElement.classList.add("lively");
    const seen = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".plop").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
}

const Picture = ({ of }) => <img src={of.image} width={of.size[0]} height={of.size[1]} alt={of.alt} loading="lazy" />;

/* Links to the running thing and its code. Either can be missing. */
function Links({ of, big }) {
  if (!of.href && !of.code) return null;
  return (
    <p className="actions">
      {of.href && <a className={big ? "button" : undefined} href={of.href} aria-label={`Open ${of.name}`} {...out}>Open</a>}
      {of.code && <a href={of.code} aria-label={`Code for ${of.name}`} {...out}>Code</a>}
    </p>
  );
}

function MainProject({ project }) {
  return (
    <article className="main-project" id={project.id} style={{ "--bg": project.colour }}>
      <div className="wrap">
        <header>
          <h3>{project.name}</h3>
          <div>
            <p className="line">{project.line}</p>
            <p className="soft">{project.built}</p>
            <Links of={project} big />
          </div>
        </header>
        <Picture of={project} />
        <dl>{project.notes.map(([what, text]) => <div key={what}><dt>{what}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </article>
  );
}

export default function App() {
  const [mood, nextMood] = useMood();
  usePlops();
  return (
    <>
      <nav aria-label="Main">
        <a className="me" href="#top">Sharmishtha Bharti</a>
        <a href="#experience">Experience</a>
        <a href={mainProjects.length ? "#main-projects" : "#side"}>Projects</a>
        <a href="#about">Skills</a>
        <a href="#contact">Contact</a>
        <button type="button" className="mood" onClick={nextMood} aria-label={`Mood lighting: ${mood.name}. Change it.`}><span>{mood.name}</span></button>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="intro">
            <Name>Sharmishtha Bharti</Name>
            <p>
              I’m a business and data analyst in Singapore. I spent two years on data and analytics teams at PwC, and now I’m doing a master’s in Business Analytics at NUS.
            </p>
            <p className="actions">
              <a className="button" href={links.resume} {...out}>Resume</a>
              <a href={`mailto:${links.email}`}>Email</a>
              <a href={links.linkedin} {...out}>LinkedIn</a>
              <a href={links.github} {...out}>GitHub</a>
            </p>
          </div>
          <Beads colours={mood.beads} />
          <p className="caption">Drag through the beads to mess them up.</p>
        </section>

        <section className="experience wrap" id="experience">
          <header className="head">
            <h2>Two years at PwC</h2>
            <p>Associate, Data &amp; Analytics, Aug 2024 to Jun 2026.<br />Intern, Apr to Aug 2024.<br />Bangalore, India.</p>
            <p className="own">{pwcIntro}</p>
          </header>
          <ul>
            {pwc.map((job) => (
              <li key={job.title} className="plop">
                <h3>{job.title}</h3>
                <p>{job.text}</p>
              </li>
            ))}
            <li className="plop">
              <p>Also took part in presenting findings to stakeholders, and helped interns and new joiners get started.</p>
            </li>
          </ul>
        </section>

        {mainProjects.length > 0 && (
          <section id="main-projects" aria-labelledby="main-title">
            <header className="head wrap"><h2 id="main-title">Projects</h2></header>
            {mainProjects.map((p) => <MainProject key={p.id} project={p} />)}
          </section>
        )}

        <section className="side wrap" id="side">
          <header className="head">
            <h2>Side projects</h2>
            <p>Quick builds, mostly for fun. All five are online.</p>
          </header>
          <ul className="cards">
            {side.map((s) => (
              <li key={s.id} className={s.id}>
                <Picture of={s} />
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <Links of={s} />
              </li>
            ))}
          </ul>
          {unfinished.length > 0 && (
            <>
              <h3 className="sub">Still building</h3>
              <dl className="pair">{unfinished.map((u) => <div key={u.name}><dt>{u.name}</dt><dd>{u.text}</dd></div>)}</dl>
            </>
          )}
        </section>

        <section className="undergrad wrap" id="undergrad">
          <h2>From my undergrad</h2>
          <ul>
            {undergrad.map((u) => (
              <li key={u.name}>
                <h3>{u.name}</h3>
                <p className="data">{u.data}</p>
                <p>{u.text}</p>
                {u.code ? <a href={u.code} aria-label={`Code for ${u.name}`} {...out}>Code</a> : <span />}
              </li>
            ))}
          </ul>
          <p className="first">{firstBuild.text} <a href={firstBuild.code} {...out}>See the code</a></p>
        </section>

        <section className="about" id="about">
          <div className="wrap">
            <div className="skills">
              <h2>Skills</h2>
              <dl>{skills.map(([group, list]) => <div key={group} className="plop"><dt>{group}</dt><dd>{list}</dd></div>)}</dl>
            </div>
            <div className="education">
              <h2>Education</h2>
              <ul>{education.map((e) => <li key={e.name}><h3>{e.name}</h3><p>{e.what}</p><p className="soft">{e.dates}</p></li>)}</ul>
            </div>
            <dl className="extras">{extras.map(([what, text]) => <div key={what}><dt>{what}</dt><dd>{text}</dd></div>)}</dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <p>I’m looking for roles in business and data analysis, product, business development and AI.</p>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <p className="actions">
            <a href={links.linkedin} {...out}>LinkedIn</a>
            <a href={links.github} {...out}>GitHub</a>
            <a href={links.resume} {...out}>Resume</a>
          </p>
        </div>
      </footer>
    </>
  );
}
