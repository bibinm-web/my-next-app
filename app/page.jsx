const benefits = [
  "Launch-ready strategy in 48 hours",
  "Enterprise-grade workflows",
  "Dedicated onboarding specialist",
];

const metrics = [
  { value: "38%", label: "average revenue lift" },
  { value: "12k+", label: "automations shipped" },
  { value: "4.9/5", label: "client satisfaction" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__background" aria-hidden="true">
          <span className="orb orb--one" />
          <span className="orb orb--two" />
          <span className="grid-glow" />
        </div>

        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#hero-title" aria-label="NovaFlow home">
            <span className="brand__mark">N</span>
            <span>NovaFlow</span>
          </a>
          <div className="nav__links" aria-label="Page links">
            <a href="#solutions">Solutions</a>
            <a href="#results">Results</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav__cta" href="#contact">
            Book a demo
          </a>
        </nav>

        <div className="hero__content">
          <div className="hero__copy">
            <p className="eyebrow">Premium growth systems for modern teams</p>
            <h1 id="hero-title">
              Turn visitors into booked calls with a beautiful, high-converting
              hero.
            </h1>
            <p className="hero__lead">
              NovaFlow helps ambitious companies design polished digital
              experiences, automate their client journey, and convert qualified
              leads without adding operational complexity.
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#contact">
                Start your project
              </a>
              <a className="button button--secondary" href="#results">
                View results
              </a>
            </div>

            <ul className="benefits" id="solutions" aria-label="Key benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>

            <div className="metrics" id="results" aria-label="Company results">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="form-card" id="contact" aria-labelledby="form-title">
            <div className="form-card__header">
              <span className="availability">Now accepting June partners</span>
              <h2 id="form-title">Get your free growth audit</h2>
              <p>
                Tell us where you want to grow. We&apos;ll reply with a custom
                action plan and next steps.
              </p>
            </div>

            <form className="lead-form">
              <label>
                Full name
                <input type="text" name="name" placeholder="Alex Morgan" />
              </label>
              <label>
                Work email
                <input type="email" name="email" placeholder="alex@company.com" />
              </label>
              <label>
                Monthly revenue
                <select name="revenue" defaultValue="">
                  <option value="" disabled>
                    Select range
                  </option>
                  <option>$10k - $50k</option>
                  <option>$50k - $250k</option>
                  <option>$250k - $1M</option>
                  <option>$1M+</option>
                </select>
              </label>
              <label>
                What should we improve first?
                <textarea
                  name="message"
                  placeholder="Lead generation, booking rate, onboarding, automation..."
                  rows={4}
                />
              </label>
              <button type="submit">Request my audit</button>
              <p className="privacy-note">
                No spam. Just a thoughtful plan from a senior strategist.
              </p>
            </form>
          </aside>
        </div>
      </section>
    </main>
  );
}
