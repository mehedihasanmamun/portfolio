import heroImage from './assets/1779034044180.jpg.jpeg'
import './App.css'

const cvFile = '/cv.pdf'

const stats = [
  { value: '4', label: 'Projects Highlighted' },
  { value: '8+', label: 'Core Technologies' },
  { value: '2', label: 'Training Tracks' },
]

const skills = [
  'React',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Firebase',
  'Tailwind CSS',
  'Daisy UI',
  'Next.js',
]

const projects = [
  {
    title: 'E-commerce Website',
    stack: 'React, Express.js, Node.js, MongoDB, Stripe',
    summary:
      'Full stack e-commerce website with dynamic product filtering and a responsive shopping experience.',
    link: 'https://github.com/mehedihasanmamun/ecommerce-app-2',
    liveLink: '#',
    liveLabel: 'Live Demo Soon',
  },
  {
    title: 'Productive Apps',
    stack: 'React, Tailwind CSS, Daisy UI',
    summary:
      'A productivity focused web application featuring responsive design, dynamic UI, and Firebase integration.',
    link: 'https://github.com/mehedihasanmamun/hero-B12A08.git',
    liveLink: '#',
    liveLabel: 'Live Demo Soon',
  },
  {
    title: 'Emergency Hotline',
    stack: 'JavaScript, Tailwind CSS',
    summary:
      'Emergency hotline application with quick-access emergency services and responsive layout behavior.',
    link: 'https://github.com/mehedibasanmamun/emergency-hotline',
    liveLink: '#',
    liveLabel: 'Live Demo Soon',
  },
  {
    title: 'Responsive Flower Shop',
    stack: 'HTML, CSS',
    summary:
      'A fully responsive flower shop website focused on clean browsing and simple visual presentation.',
    link: 'https://github.com/mehedihasanmamun/b12a02-responsive-flowers.git',
    liveLink: '#',
    liveLabel: 'Live Demo Soon',
  },
]

const education = [
  {
    title: 'Diploma in Mechanical',
    institute: 'Rangpur Polytechnic Institute, Rangpur',
    meta: 'Rangpur, Bangladesh | 2017 - 2021',
  },
  {
    title: 'SSC in Science',
    institute: 'RCCI Public School and College, Rangpur',
    meta: 'Rangpur, Bangladesh | 2013 - 2015',
  },
]

const courses = [
  'Complete Web Development - Programming Hero',
  'Build Responsive Real World Websites with HTML and CSS - Udemy',
]

function App() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          Mehedi<span>Dev</span>
        </a>

        <nav className="nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="topbar-cta" href="mailto:mehedimamunjohn@gmail.com">
          Hire Me
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Frontend Developer / React / Firebase / MongoDB</p>
            <h1>
              Mehedi Hasan Mamun
              <span>building modern web experiences with React.</span>
            </h1>
            <p className="hero-text">
              Motivated frontend developer skilled in React, Firebase, MongoDB,
              and Daisy UI. I enjoy building responsive, user-friendly web
              applications with clean code and strong visual presentation.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View My Work
              </a>
              <a className="btn btn-secondary" href={cvFile} download>
                Download CV
              </a>
              <a
                className="btn btn-secondary"
                href="https://linkedin.com/in/mehedi-mamun-251593306"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>

            <div className="quick-contact">
              <span>01708344554</span>
              <span>mehedimamunjohn@gmail.com</span>
              <span>Rangpur, Bangladesh</span>
            </div>

            <div className="stats-grid">
              {stats.map((item) => (
                <article className="stat-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-orb" />
              <div className="portrait-glow" />
              <img className="portrait-image" src={heroImage} alt="Mehedi Hasan Mamun" />
            </div>
          </div>
        </section>

        <section className="section intro-strip" id="about">
          <div className="section-heading">
            <p className="eyebrow">Summary</p>
            <h2>Clean frontend thinking with practical project experience.</h2>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <p>
                I focus on building responsive interfaces that look modern, feel
                smooth to use, and stay readable across devices. My workflow is
                centered around React, reusable UI structure, and efficient code.
              </p>
            </div>
            <div className="about-card accent-card">
              <p>
                I am comfortable working with frontend and backend tools
                together, especially when building portfolio sites, landing
                pages, e-commerce experiences, and interactive web apps.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">Technical Skills</p>
            <h2>Tools and technologies I work with.</h2>
          </div>

          <div className="skills-layout">
            <article className="info-card">
              <span className="card-index">01</span>
              <h3>Languages</h3>
              <p>JavaScript, TypeScript</p>
            </article>

            <article className="info-card">
              <span className="card-index">02</span>
              <h3>Technologies</h3>
              <p>
                HTML, CSS, Tailwind CSS, Daisy UI, React, Next.js, Node.js,
                Express.js, MongoDB, Firebase, Git, JWT, Netlify, Vercel
              </p>
            </article>
          </div>

          <div className="skill-tags">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Personal Projects</p>
            <h2>Projects that reflect my frontend and full stack learning.</h2>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div>
                  <p className="project-type">{project.stack}</p>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.summary}</p>
                <div className="project-links">
                  <a href={project.link} target="_blank" rel="noreferrer">
                    View Repository
                  </a>
                  <a className="project-live" href={project.liveLink}>
                    {project.liveLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section">
          <div>
            <div className="section-heading left-align">
              <p className="eyebrow">Education</p>
              <h2>Academic background that shaped my discipline.</h2>
            </div>

            <div className="timeline">
              {education.map((item) => (
                <article className="timeline-item" key={item.title}>
                  <span>{item.meta}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.institute}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="section-heading left-align">
              <p className="eyebrow">Training</p>
              <h2>Courses that supported my web development journey.</h2>
            </div>

            <div className="testimonial-stack">
              {courses.map((course) => (
                <article className="testimonial-card" key={course}>
                  <p>{course}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build a polished and professional website together.</h2>
            <p>
              Reach out for portfolio websites, landing pages, React UI work, or
              frontend collaboration opportunities.
            </p>

            <div className="contact-actions">
              <a className="btn btn-primary" href="mailto:mehedimamunjohn@gmail.com">
                mehedimamunjohn@gmail.com
              </a>
              <a
                className="btn btn-secondary"
                href="https://github.com/mehedihasanmamun"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <a className="brand footer-brand" href="#home">
              Mehedi<span>Dev</span>
            </a>
            <p>Frontend developer focused on modern React websites and clean user experiences.</p>
          </div>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href={cvFile} download>
              Download CV
            </a>
            <a href="mailto:mehedimamunjohn@gmail.com">Email Me</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
