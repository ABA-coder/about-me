import c from "../content.json";

type Project = (typeof c.projects)[number] & { link?: string };

export default function Home() {
  return (
    <main className="wrap">
      <header className="hero">
        <p className="eyebrow">{c.location}</p>
        <h1>{c.name}</h1>
        <p className="role">{c.role}</p>
        <p className="intro">{c.intro}</p>
        <nav className="links">
          <a href={c.github}>GitHub</a>
          <a href={c.team}>Командный GitHub</a>
          <a href={c.linkedin}>LinkedIn</a>
          <a href={c.telegram}>Telegram</a>
          <a href={`mailto:${c.email}`}>Email</a>
        </nav>
        <p className="langs">{c.languages}</p>
      </header>

      <section>
        <h2><span>01</span>Что я умею</h2>
        <div className="skills">
          {c.skills.map((g) => (
            <div className="skill-row" key={g.title}>
              <h3>{g.title}</h3>
              <ul className="stack">
                {g.items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2><span>02</span>Проекты</h2>
        <div className="projects">
          {(c.projects as Project[]).map((p) => (
            <article className="project" key={p.name}>
              <div className="project-head">
                <h3>{p.name}</h3>
                <span className="tag">{p.tag}</span>
              </div>
              <p>{p.text}</p>
              <ul className="stack">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {p.link && <a className="more" href={p.link}>Репозиторий →</a>}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2><span>03</span>Опыт и образование</h2>
        <div className="projects">
          {[...c.experience, ...c.education].map((e) => (
            <div className="card" key={e.title}>
              <h3>{e.title}</h3>
              <p className="meta">{e.meta}</p>
              {e.text && <p>{e.text}</p>}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2><span>04</span>Хакатоны</h2>
        <div className="grid two">
          {c.hackathons.map((h) => (
            <div className="card accent" key={h.title}>
              <h3>{h.title}</h3>
              <ul className="plain">
                {h.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2><span>05</span>Как я работаю с AI</h2>
        <div className="grid">
          {c.ai.map((a) => (
            <div className="card" key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer>{c.madeWith}</footer>
    </main>
  );
}
