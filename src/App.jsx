import React, { useState } from 'react';
import workspaceHero from './assets/workspace-hero.jpg';

const profile = {
  name: 'Angela Camille J. Adison',
  role: 'Software Engineer',
  location: 'Makati, Metro Manila, Philippines',
  phone: '+63 977 302 6038',
  email: 'camille.adison06@gmail.com',
  github: 'github.com/angelaadsn',
  linkedin: 'linkedin.com/in/camille-adison',
  summary:
    'Frontend-focused software engineer building web applications, user interfaces, and database-backed systems through internship and academic project experience.',
  about:
    'I enjoy turning interface requirements into clear, usable screens. My work spans React, JavaScript, PHP, SQL, Figma wireframes, and Git-based collaboration across frontend workflows, admin dashboards, reporting tools, and e-commerce experiences.',
  highlights: ['Frontend development', 'UI wireframing', 'Database-backed systems'],
  skills: [
    {
      label: 'Languages & Frameworks',
      items: ['Java', 'JavaScript', 'PHP', 'HTML', 'CSS', 'Bootstrap', 'Spring Boot', 'React'],
    },
    {
      label: 'Backend & Database',
      items: ['RESTful APIs', 'SQL', 'Apache Tomcat'],
    },
    {
      label: 'Developer Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Maven', 'npm'],
    },
    {
      label: 'Design & AI',
      items: ['Figma', 'Canva', 'GitHub Copilot', 'Codex', 'Prompt Engineering'],
    },
  ],
  experience: [
    {
      company: 'Philproperties International Corporation',
      role: 'Web Developer Intern',
      tools: 'JavaScript, HTML, CSS, Git, Figma',
      dates: 'March 2024 - June 2024',
      bullets: [
        'Contributed to frontend development of Philproperties main web application, supporting user-facing interface updates in an internship delivery environment.',
        'Created and refined Figma wireframes from interface requirements, helping align design direction before frontend implementation.',
        'Collaborated with project stakeholders and development peers using Git-based workflows to connect design decisions with practical web implementation needs.',
      ],
    },
  ],
  projects: [
    {
      name: 'Web-Based Timekeeping and Payroll System Using Fingerprint Biometrics',
      role: 'Frontend Developer',
      tools: 'PHP, HTML, CSS, Bootstrap, JavaScript, SQL, Git',
      bullets: [
        'Developed frontend workflows for login, attendance logs, reports, admin dashboard, database, and payroll-related modules.',
        'Gathered requirements through client discussions and HR interviews, then translated product needs into frontend screens and system behavior.',
        'Supported payroll data handling and project version control using SQL and Git-based workflows during academic development.',
      ],
    },
    {
      name: 'Album and Merchandise E-Commerce Platform',
      role: 'Frontend Developer',
      tools: 'React.js, HTML, CSS, Bootstrap, JavaScript, npm',
      bullets: [
        'Built responsive frontend features for an album and merchandise e-commerce platform as part of a 5-member team.',
        'Improved usability, accessibility, and customer browsing flows while coordinating interface consistency across key pages.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Technological University of the Philippines Manila',
      year: '2024',
      honors: 'Cum Laude, GWA: 1.48',
    },
    {
      degree: 'Information and Communications Technology',
      school: 'Philippine Christian University - Dasmarinas Campus',
      year: '2020',
      honors: 'With High Honors',
    },
  ],
};

const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="site-section">
      <div className="section-shell">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="site-page">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${profile.name} home`}>
          <span>ACA</span>
          {profile.name}
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
        <nav
          id="primary-navigation"
          className={isMenuOpen ? 'is-open' : ''}
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="primary-link" href="#contact">
                Contact Me
              </a>
              <a className="secondary-link" href={`https://${profile.github}`}>
                View GitHub
              </a>
            </div>
            <div className="hero-highlights" aria-label="Professional highlights">
              {profile.highlights.map((highlight) => (
                <span key={highlight}>{highlight}</span>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <img src={workspaceHero} alt="Workspace with laptop, code editor, and UI wireframes" />
          </div>
        </section>

        <Section id="about" eyebrow="About" title="Building Practical Frontend Experiences">
          <div className="about-layout">
            <p>{profile.about}</p>
            <div className="quick-facts" aria-label="Quick facts">
              <div>
                <strong>Based in</strong>
                <span>{profile.location}</span>
              </div>
              <div>
                <strong>Focus</strong>
                <span>React, JavaScript, UI development</span>
              </div>
              <div>
                <strong>Workflow</strong>
                <span>Figma to frontend, Git collaboration</span>
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="Technical Toolkit">
          <div className="skills-grid">
            {profile.skills.map((skill) => (
              <article className="skill-card" key={skill.label}>
                <h3>{skill.label}</h3>
                <div>
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Professional Experience">
          <div className="timeline">
            {profile.experience.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-meta">{job.dates}</div>
                <div>
                  <h3>{job.company}</h3>
                  <p>
                    {job.role} | {job.tools}
                  </p>
                  <BulletList items={job.bullets} />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Selected Academic Projects">
          <div className="project-grid">
            {profile.projects.map((project) => (
              <article className="project-card" key={project.name}>
                <p>{project.role}</p>
                <h3>{project.name}</h3>
                <span>{project.tools}</span>
                <BulletList items={project.bullets} />
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education" title="Academic Background">
          <div className="education-list">
            {profile.education.map((item) => (
              <article className="education-item" key={`${item.degree}-${item.school}`}>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                <span>
                  {item.year} | {item.honors}
                </span>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's Connect">
          <div className="contact-panel">
            <div>
              <p>
                Open to frontend development opportunities, collaborative projects, and conversations
                about practical web applications.
              </p>
              <a className="primary-link" href={`mailto:${profile.email}`}>
                Email Camille
              </a>
            </div>
            <address>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
              <a href={`https://${profile.github}`}>{profile.github}</a>
              <a href={`https://${profile.linkedin}`}>{profile.linkedin}</a>
            </address>
          </div>
        </Section>
      </main>
    </div>
  );
}

export default App;
