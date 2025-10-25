export default function HomePage() {
  return (
    <main className="page">
      <header className="nav">
        <div className="container nav__inner">
          <div className="brand">
            <img src="/logo.svg" alt="Upskill Foundarly" className="brand__logo" />
            <span className="brand__name">Upskill Foundarly</span>
          </div>
          <a className="btn btn--ghost" href="#apply">Apply</a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1>Outcome-first upskilling for builders and leaders</h1>
            <p className="lead">
              Master technical, interpersonal, and entrepreneurship skills through
              projects, coaching, and a community that holds you accountable.
            </p>
            <div className="cta">
              <a className="btn btn--primary" href="#apply">Get started</a>
              <a className="btn btn--ghost" href="#tracks">Explore tracks</a>
            </div>
            <div className="trust">
              <span>Results that matter:</span>
              <ul>
                <li>Real portfolio projects</li>
                <li>Interview-ready skills</li>
                <li>Founder-grade execution</li>
              </ul>
            </div>
          </div>
          <div className="hero__visual" aria-hidden>
            <div className="card-grid">
              <div className="card">
                <h3>Technical</h3>
                <p>Full-stack, AI, cloud, and systems design.</p>
              </div>
              <div className="card">
                <h3>Interpersonal</h3>
                <p>Communication, leadership, collaboration, and influence.</p>
              </div>
              <div className="card">
                <h3>Entrepreneurship</h3>
                <p>Idea validation, GTM, fundraising, and execution.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tracks" className="section">
        <div className="container">
          <h2>Three tracks. One outcome: real progress.</h2>
          <div className="features">
            <article className="feature">
              <h3>Technical</h3>
              <p>
                Ship production-grade apps. Learn modern stacks (Next.js, React, cloud),
                data/AI workflows, and systems design by building real deliverables.
              </p>
              <ul>
                <li>Weekly build sprints with code reviews</li>
                <li>Architecture critiques and pair programming</li>
                <li>Deployment to Vercel, AWS, and edge</li>
              </ul>
            </article>
            <article className="feature">
              <h3>Interpersonal</h3>
              <p>
                Become the teammate leaders rely on. Practice high-stakes communication and
                conflict resolution in realistic scenarios.
              </p>
              <ul>
                <li>Live workshops with actionable frameworks</li>
                <li>Recorded practice with feedback</li>
                <li>Leadership and negotiation drills</li>
              </ul>
            </article>
            <article className="feature">
              <h3>Entrepreneurship</h3>
              <p>
                Validate ideas fast. Build MVPs, talk to users, iterate, and ship.
              </p>
              <ul>
                <li>Customer discovery and problem interviews</li>
                <li>Lean experiments and KPI tracking</li>
                <li>Fundraising story and pitch practice</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container outcomes">
          <h2>Designed for outcomes, not busywork</h2>
          <div className="outcome-grid">
            <div className="outcome">
              <h4>Career acceleration</h4>
              <p>Promotions, job offers, and role changes backed by projects.</p>
            </div>
            <div className="outcome">
              <h4>Portfolio that lands interviews</h4>
              <p>Public GitHub and live apps that demonstrate capability.</p>
            </div>
            <div className="outcome">
              <h4>Founder momentum</h4>
              <p>MVPs shipped, revenue experiments run, investors pitched.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container testimonials">
          <h2>What ambitious learners say</h2>
          <div className="testimonial-grid">
            <blockquote className="quote">
              <p>
                “In 8 weeks I shipped two apps and cleared interviews I’d been stuck on.
                The accountability and feedback loops are gold.”
              </p>
              <footer>— Priya, Software Engineer</footer>
            </blockquote>
            <blockquote className="quote">
              <p>
                “The entrepreneurship track forced real customer conversations. Built an MVP,
                got first 50 users, and a pre-seed intro.”
              </p>
              <footer>— Omar, Founder</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section id="apply" className="section section--emphasis">
        <div className="container apply">
          <h2>Ready to level up?</h2>
          <p className="lead">
            Apply in 2 minutes. We read every application and reply within 48 hours.
          </p>
          <div className="cta">
            <a className="btn btn--primary" href="mailto:hello@upskillfoundarly.com?subject=Application%20to%20Upskill%20Foundarly">Apply via email</a>
            <a className="btn btn--ghost" href="#">Download program guide</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="brand">
            <img src="/logo.svg" alt="Upskill Foundarly" className="brand__logo" />
            <span className="brand__name">Upskill Foundarly</span>
          </div>
          <nav className="footer__links">
            <a href="#tracks">Tracks</a>
            <a href="#apply">Apply</a>
            <a href="mailto:hello@upskillfoundarly.com">Contact</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
