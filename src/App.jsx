import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import { profile } from "./data/profile";
import viteLogo from './assets/vite.svg'
import './App.css'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [photoFailed, setPhotoFailed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const [formState, setFormState] = useState({
    sender: "",
    sender_email: '',
    topic: "Full-Stack Web App / MVP",
    message: "",
  });

  const handleInquirySubmit = async (e) => {
  e.preventDefault();
  setSending(true);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender_name: formState.sender,
        sender_email: formState.sender_email,
        subject: formState.topic,
        message: formState.message
      })
    });

    const result = await response.json();

    if (result.success) {
      alert('Message sent! I will reply to your email soon.');
      setFormState({
        sender: '',
        sender_email: '',
        topic: 'Full-Stack Web App / MVP',
        message: ''
      });
      setModalOpen(false);
    } else {
      alert('Error: ' + (result.error || 'Could not send message'));
    }
  } catch (err) {
    alert('Network error. Please try again.');
  } finally {
    setSending(false);
  }
};

  const categories = ["All", ...profile.skillGroups.map((g) => g.category)];
  const visibleGroups =
    selectedCategory === "All"
      ? profile.skillGroups
      : profile.skillGroups.filter((g) => g.category === selectedCategory);

  return (
    <div className="site">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand-dot" />
          {profile.name}
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setModalOpen(true)}
          >
            Hire / Contact
          </button>
        </nav>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-copy">
            <span className="status-pill">
              <span className="pulse" />
              {profile.availability}
            </span>
            <h1>
              {profile.name}
              <span className="gradient-text">{profile.headline}</span>
            </h1>
            <p className="stack-line">{profile.stackLine}</p>
            <p className="hero-summary">{profile.summary}</p>
            <p className="location-line">{profile.location}</p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setModalOpen(true)}
              >
                Start a Project
              </button>
              <a
                className="btn btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                GitHub / LinkedIn
              </a>
              <a className="btn btn-ghost" href={`tel:${profile.phone}`}>
                {profile.phone}
              </a>
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-ring">
              {photoFailed ? (
                <div className="portrait-fallback">{profile.initials}</div>
              ) : (
                <img
                  src="/profile.jpg"
                  alt={`${profile.name} portrait`}
                  className="portrait"
                  onError={() => setPhotoFailed(true)}
                />
              )}
            </div>
            <div className="portrait-caption">
              <strong>.NET Core + MERN + Python</strong>
              <span>API Architecture &amp; Technical Mentoring</span>
            </div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Career highlights">
          {profile.stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong className="gradient-text">{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section id="services" className="section">
          <div className="section-head">
            <span className="eyebrow">What I Deliver</span>
            <h2>Core Freelance Services</h2>
          </div>
          <div className="cards-two">
            {profile.services.map((service) => (
              <article className="glass-card service-card" key={service.title}>
                <span className="service-num">{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head">
            <span className="eyebrow">Technology Stack</span>
            <h2>Technical Skills</h2>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Skill groups">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-chip ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="skill-groups">
            {visibleGroups.map((group) => (
              <div className="glass-card skill-card" key={group.category}>
                <h3>{group.category}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head">
            <span className="eyebrow">Career Track</span>
            <h2>Experience</h2>
          </div>
          <div className="timeline">
            {profile.experience.map((item) => (
              <article className="glass-card timeline-item" key={item.role}>
                <span className="timeline-node" aria-hidden="true" />
                <div className="card-top">
                  <h3>{item.role}</h3>
                  <span className="period-pill">{item.period}</span>
                </div>
                <p className="item-subtitle">{item.subtitle}</p>
                <ul className="bullet-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head">
            <span className="eyebrow">Portfolio Highlights</span>
            <h2>Key Technical Projects</h2>
          </div>
          <div className="cards-three">
            {profile.projects.map((project) => (
              <article className="glass-card project-card" key={project.title}>
                <span className="project-label">{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag tag-accent" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <span className="eyebrow">Academic Credential</span>
            <h2>Education</h2>
          </div>
          {profile.education.map((edu) => (
            <div className="glass-card edu-card" key={edu.degree}>
              <h3>{edu.degree}</h3>
              <span className="period-pill">{edu.status}</span>
            </div>
          ))}
        </section>

        <section className="cta-banner">
          <div>
            <h2>Need an API Architect or Full-Stack Partner?</h2>
            <p>{profile.location}</p>
          </div>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setModalOpen(true)}
            >
              Send an Inquiry
            </button>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>{profile.name}</span>
        <span>{profile.stackLine}</span>
      </footer>

      {modalOpen && (
  <div
    className="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="inquiry-title"
    onClick={() => setModalOpen(false)}
  >
    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
      <div className="card-top">
        <h2 id="inquiry-title">Start a Conversation</h2>
        <button
          type="button"
          className="close-btn"
          aria-label="Close contact dialog"
          onClick={() => setModalOpen(false)}
        >
          ×
        </button>
      </div>
      <form onSubmit={handleInquirySubmit} className="inquiry-form">
        <label>
          Your Name
          <input
            type="text"
            required
            value={formState.sender}
            onChange={(e) =>
              setFormState({ ...formState, sender: e.target.value })
            }
            placeholder="Enter your name"
          />
        </label>

        <label>
          Your Email
          <input
            type="email"
            required
            value={formState.sender_email || ''}
            onChange={(e) =>
              setFormState({ ...formState, sender_email: e.target.value })
            }
            placeholder="Enter your email"
          />
        </label>

        <label>
          Engagement Type
          <select
            value={formState.topic}
            onChange={(e) =>
              setFormState({ ...formState, topic: e.target.value })
            }
          >
            <option value="Full-Stack Web App / MVP">
              Full-Stack Web App / MVP
            </option>
            <option value="RESTful API Design & Integration">
              RESTful API Design &amp; Integration
            </option>
            <option value="Python Automation & AI Workflows">
              Python Automation &amp; AI Workflows
            </option>
            <option value="Code Review & Technical Mentoring">
              Code Review &amp; Technical Mentoring
            </option>
          </select>
        </label>

        <label>
          Project Details
          <textarea
            rows={4}
            required
            value={formState.message}
            onChange={(e) =>
              setFormState({ ...formState, message: e.target.value })
            }
            placeholder="Share your timeline, goals, and tech stack"
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  </div>
)}

    </div>
  );
}

