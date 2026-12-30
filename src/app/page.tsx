
const skillGroups = [
  { area: "Frontend development", tools: ["HTML", "CSS", "JavaScript", "React"] },
  { area: "Backend development", tools: ["Node.js", "JavaScript"] },
  { area: "Database & ORM", tools: ["PostgreSQL", "Prisma"] },
  { area: "Full-stack engineering", tools: ["Frontend–backend integration", "Web application development"] },
  { area: "Professional skills", tools: ["Project management", "Team collaboration", "Problem solving"] },
];

export default function Home() {
  return <main>
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark">BK</span><span>BOKA KORJO<span className="accent">.</span></span></a>
      <nav className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      <a className="header-cta" href="#contact">Let&apos;s talk ↗</a>
    </header>
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot"/> SOFTWARE ENGINEER · FULL-STACK DEVELOPER</div>
        <p className="eyebrow">HELLO, I&apos;M</p><h1>Boka Korjo<span className="accent">.</span></h1>
        <h2>I turn curiosity into <span className="accent">digital solutions.</span></h2>
        <p className="hero-description">I&apos;m a Software Engineer and full-stack developer who enjoys understanding how things work and turning ideas into useful, thoughtfully built software.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work ↗</a><a className="button button-ghost" href="#contact">Get in touch</a></div>
        <div className="social-links">
          <a href="https://github.com/bokakorjo" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="mailto:bokakorjo@gmail.com"> bokakorjo@gmail.com ↗
            </a>
          <a href="tel:+251911876235">Phone: +251 911 876 235 ↗</a>
        </div>
      </div>
      <div className="hero-art"><div className="portrait-frame"><img src="/profile.png" alt="Original outdoor portrait of Boka Korjo" className="portrait"/></div></div>
      <a className="scroll-cue" href="#about">— SCROLL TO EXPLORE</a>
    </section>
    <section className="section-wrap content-section" id="about">
      <div className="section-heading"><p className="eyebrow">01 / MY STORY</p><h2>A curious mind, a passion for <span className="accent">building.</span></h2></div>
      <div className="about-grid">
        <p className="about-lead">My journey into software engineering began with one simple thing: curiosity about how the technology works.</p>
        <div className="about-detail">
          <p>Growing up, I was curious about technology and how things work. During my high school, that curiosity led me to computers. I became excited to understand how they work and wanted to explore the technology behind the things we use every day.</p>
          <p>That interest inspired me to study Software Engineering at Haramaya University. Today, I work across the full stack and enjoy turning ideas into practical digital solutions.</p>
          <p>I believe great results come from teamwork, sharing ideas, and learning from one another. I value collaboration, continuous learning, and writing software that solves real problems.</p>
        </div>
      </div>
    </section>
    <section className="section-wrap content-section" id="skills">
      <div className="section-heading"><p className="eyebrow">02 / WHAT I BRING</p><h2>Skills &amp; <span className="accent">strengths</span></h2><p className="section-subtitle">My areas of focus as a full-stack developer.</p></div>
      <div className="skill-groups">{skillGroups.map(group => <article className="skill-group" key={group.area}>
        <h3>{group.area}</h3>
        <div className="skill-list">{group.tools.map(tool => <span className="skill-pill" key={tool}>{tool}</span>)}</div>
      </article>)}</div>
      <p className="skills-note">My full-stack toolkit covers frontend interfaces, backend development, and relational data management using JavaScript, React, Node.js, Prisma, and PostgreSQL.</p>
    </section>
    <section className="section-wrap content-section" id="projects">
      <div className="section-heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects I&apos;ve <span className="accent">worked on.</span></h2></div>
      <div className="project-grid"><article className="project-card">
        <div className="project-topline">01 / FEATURED PROJECT <span className="accent">↗</span></div>
        <div className="project-visual">&lt; <strong>HULMS<span className="accent">_</span></strong> /&gt;</div>
        <p className="project-type">University project</p><h3>Haramaya University Laboratory Management System (HULMS)</h3>
        <p className="project-description">A full-stack web application developed to support laboratory management at Haramaya University. I served as the project manager, coordinating the work and helping the team stay aligned throughout the project.</p>
        <div className="project-stack"><span>JavaScript</span><span>React</span><span>Node.js</span><span>Prisma</span><span>PostgreSQL</span></div>
        <div className="project-links"><a href="https://github.com/bokakorjo" target="_blank" rel="noreferrer">GitHub profile ↗</a><span>More projects coming soon</span></div>
      
</article>
<article className="project-card">
  <div className="project-topline">
    02 / PROJECT <span className="accent">↗</span>
  </div>

  <div className="project-visual">
    &lt; <strong>STUDENT AUTH<span className="accent">_</span></strong> /&gt;
  </div>

  <p className="project-type">Student project</p>
  <h3>Student Authentication System</h3>

  <p className="project-description">
    A student authentication interface developed for Haramaya University,
    featuring a student login page and an administrator dashboard
    for managing password reset requests.
  </p>

  <div className="project-gallery">
    <div className="project-gallery-track">

      <figure className="project-gallery-slide">
        <img
          src="/student-login.webp"
          alt="Student login page"
        />
        <figcaption>01 — Student Login</figcaption>
      </figure>

      <figure className="project-gallery-slide">
        <img
          src="/student-admin.webp"
          alt="Administrator dashboard"
        />
        <figcaption>02 — Administrator Dashboard</figcaption>
      </figure>

    </div>
  </div>

  <p className="gallery-hint">
    Scroll horizontally to view both screenshots →
  </p>
</article>
</div>
    </section>
    <section className="section-wrap contact-section" id="contact">
      <p className="eyebrow">04 / LET&apos;S CONNECT</p><h2>Have an idea?<br/><span className="accent">Let&apos;s build it.</span></h2>
      <p className="contact-copy">I&apos;m always glad to connect with people, exchange ideas, and explore opportunities to build meaningful software together.</p>
      <a href="mailto:bokakorjo@gmail.com">
  bokakorjo@gmail.com ↗
</a>
      <p><a href="tel:+251911876235">+251 911 876 235 ↗</a></p>
      <p><a href="https://github.com/bokakorjo" target="_blank" rel="noreferrer">Explore my GitHub profile ↗</a></p>
    </section>
    <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">BK</span><span>BOKA KORJO<span className="accent">.</span></span></a><p>Designed &amp; built with care.</p><a href="#home">Back to top ↑</a></footer>
  </main>;
}
