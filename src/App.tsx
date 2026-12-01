import { useState, type ReactNode } from "react";
import About from "./About";
import { profile, services, skills, projects, pricing, testimonials } from "./data";

const links = [
  ["home", "Home"], ["about", "About Me"], ["services", "Services"], ["skills", "Skills"],
  ["work", "Work"], ["pricing", "Pricing"], ["testimonials", "Testimonials"],
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#home" className="logo">{profile.logo}</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "links open" : "links"}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn dark small">Let's talk</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>
  <span className="name">{profile.name} Here!</span>
  <span className="role">{profile.role}</span>
</h1>
          <p className="lead">{profile.intro}</p>
          <div className="row">
            <a href="#about" className="btn teal">Learn more</a>
            <a href="#contact" className="btn dark">Hire me</a>
          </div>
        </div>
        <div className="ring">
          <div className="disc">
            <img
              src={profile.photo}
              alt={profile.name}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <span className="initials">{profile.logo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Title({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="title"><h2>{children}</h2>{sub && <p>{sub}</p>}</div>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />

        <section id="services" className="section tint">
          <div className="wrap">
            <Title sub="What I can build for you">Services</Title>
            <div className="grid four">
              {services.map((s) => (
                <article key={s.title} className="card"><h3>{s.title}</h3><p>{s.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
  <div className="wrap">
    <Title sub="Tools I use when working on projects">Skills</Title>
    <div className="skill-grid">
      {skills.map((s) => (
        <div key={s.name} className="skill-icon">
          <img src={s.icon} alt="" width="48" height="48" />
          <span>{s.name}</span>
        </div>
      ))}
    </div>
  </div>
</section>

        <section id="work" className="section tint">
          <div className="wrap">
            <Title sub="Selected projects">Work</Title>
            <div className="grid three">
              {projects.map((p) => (
  <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="card work">
    <div className="thumb">
      <img src={p.photo} alt={p.title} />
    </div>
    <h3>{p.title}</h3><p>{p.text}</p>
  </a>
))}
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="wrap">
            <Title sub="Clear prices, no surprises">Pricing</Title>
            <div className="grid three">
              {pricing.map((p) => (
                <article key={p.name} className={p.featured ? "card plan featured" : "card plan"}>
                  <h3>{p.name}</h3>
                  <div className="price">{p.price}</div>
                  <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  <a href="#contact" className={p.featured ? "btn teal" : "btn dark"}>Get a quote</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="section tint">
          <div className="wrap">
            <Title sub="What people say about working with me">Testimonials</Title>
            <div className="grid two">
              {testimonials.map((t, i) => (
                <figure key={i} className="card quote">
                  <blockquote>{t.text}</blockquote>
                  <figcaption><b>{t.name}</b> <span>{t.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
  <div className="wrap">
    <h2>Have a project in mind?</h2>
    <p>Send me a short description and I will reply within 24-hrs.</p>

    <div className="contact-actions">
      <a className="btn teal" href={`mailto:${profile.email}`}>Email me</a>
      <a className="btn outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      <a className="btn outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    </div>

    <div className="phones">
      <a href="tel:+250798696026"><span>Rwanda</span>+250 798 696 026</a>
      <a href="tel:+231555723496"><span>Liberia</span>+231 555 723 496</a>
    </div>
  </div>
</section>
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}

export default App;