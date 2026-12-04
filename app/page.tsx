import { GithubProjects } from "@/components/github-projects";

const skillGroups = [
  { number: "01", title: "Backend", items: ["PHP", "Laravel", "Node.js", "Express", "Python"] },
  { number: "02", title: "Data & infrastructure", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker"] },
  { number: "03", title: "Application layer", items: ["REST APIs", "JWT", "Queues", "WebSockets", "Integrations"] },
  { number: "04", title: "Product engineering", items: ["React", "Next.js", "JavaScript", "HTML / CSS", "Flutter"] },
];

const principles = [
  { n: "01", title: "Understand before changing", body: "Map the existing workflow, business rules, and dependencies before touching production behavior." },
  { n: "02", title: "Design for failure", body: "Treat retries, idempotency, timeouts, observability, and recovery as part of the feature." },
  { n: "03", title: "Make complexity explainable", body: "Prefer clear boundaries, explicit contracts, focused services, and documentation people can use." },
];

export default function Home() {
  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <header className="site-header shell">
        <a className="wordmark" href="#top" aria-label="Abhishek Goud home">
          <span className="wordmark-mark">AG</span>
          <span>ABHISHEK<br />GOUD<span className="wordmark-dot">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#approach">Approach</a><a href="#stack">Stack</a><a href="#work">Work</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="https://github.com/AbhishekRGoud" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> BACKEND ENGINEERING / INDIA</div>
          <p className="hero-kicker">I BUILD THE LOGIC</p>
          <h1>Behind the<br /><em>interface.</em></h1>
          <p className="hero-description">I&apos;m Abhishek — a backend-focused engineer working across Laravel, Node.js, and Python. I turn complex product requirements into dependable APIs, workflows, and systems that teams can build on.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">EXPLORE MY WORK <span>↘</span></a>
            <a className="button button-quiet" href="https://github.com/AbhishekRGoud" target="_blank" rel="noreferrer">GITHUB PROFILE <span>↗</span></a>
          </div>
          <div className="hero-footnote"><span className="status-pulse" /> OPEN TO BACKEND ENGINEERING OPPORTUNITIES</div>
        </div>

        <aside className="terminal-card" aria-label="Engineering profile terminal">
          <div className="terminal-top"><div className="terminal-lights"><i /><i /><i /></div><span>ENGINEER_PROFILE.TXT</span><span className="terminal-top-right">READ ONLY</span></div>
          <div className="terminal-body">
            <div className="terminal-line"><span className="terminal-number">01</span><span className="terminal-command">$ whoami</span></div>
            <p className="terminal-output">Abhishek Goud</p>
            <div className="terminal-line"><span className="terminal-number">02</span><span className="terminal-command">$ focus --current</span></div>
            <p className="terminal-output">Backend systems / API architecture</p>
            <div className="terminal-line"><span className="terminal-number">03</span><span className="terminal-command">$ primary-tools</span></div>
            <div className="terminal-tags"><span>Laravel</span><span>Node.js</span><span>Python</span><span>PostgreSQL</span></div>
            <div className="terminal-line"><span className="terminal-number">04</span><span className="terminal-command">$ engineering-principle</span></div>
            <p className="terminal-output terminal-highlight">Make it reliable. Make it clear.</p>
            <div className="terminal-cursor-row"><span className="terminal-prompt">➜</span><span className="terminal-cursor" /></div>
          </div>
          <div className="terminal-bottom"><span>PROFILE / 001</span><span>UPDATED 2026</span></div>
        </aside>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="index-line" /><span>01 — 05</span></div>
      </section>

      <section className="ticker" aria-label="Engineering technologies">
        <div className="ticker-track"><span>LARAVEL</span><b>✳</b><span>PHP</span><b>✳</b><span>NODE.JS</span><b>✳</b><span>PYTHON</span><b>✳</b><span>POSTGRESQL</span><b>✳</b><span>REDIS</span><b>✳</b><span>API DESIGN</span><b>✳</b><span>LARAVEL</span><b>✳</b><span>PHP</span><b>✳</b><span>NODE.JS</span><b>✳</b><span>PYTHON</span><b>✳</b><span>POSTGRESQL</span><b>✳</b><span>REDIS</span><b>✳</b><span>API DESIGN</span><b>✳</b></div>
      </section>

      <section className="section shell intro-section" id="approach">
        <div className="section-label"><span>01 / APPROACH</span><span>THE ENGINEERING MINDSET</span></div>
        <div className="intro-grid">
          <h2>Good software<br />is <em>intentional.</em></h2>
          <div className="intro-copy"><p className="large-copy">I care about what happens after the happy path.</p><p>Beyond making an endpoint work, I think about concurrency, edge cases, data integrity, backward compatibility, and how a system behaves when an integration fails. The goal is not complexity for its own sake. It is software that stays understandable as the product grows.</p><a className="text-link" href="#principles">MY ENGINEERING PRINCIPLES <span>↘</span></a></div>
        </div>
      </section>

      <section className="section section-dark" id="stack"><div className="shell">
        <div className="section-label"><span>02 / TOOLKIT</span><span>LANGUAGES · FRAMEWORKS · SYSTEMS</span></div>
        <div className="stack-heading"><h2>The tools are<br /><em>means, not ends.</em></h2><p>My strongest lane is backend engineering, with enough full-stack range to understand how the whole product fits together.</p></div>
        <div className="skill-grid">{skillGroups.map((group) => <article className="skill-card" key={group.number}><div className="skill-number">{group.number}</div><h3>{group.title}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </div></section>

      <section className="section shell principles-section" id="principles">
        <div className="section-label"><span>03 / PRINCIPLES</span><span>HOW I MAKE DECISIONS</span></div>
        <div className="principles-layout"><h2>Think clearly.<br /><em>Build carefully.</em></h2><div className="principle-list">{principles.map((p) => <article className="principle-row" key={p.n}><span>{p.n}</span><div><h3>{p.title}</h3><p>{p.body}</p></div><span className="principle-arrow">↗</span></article>)}</div></div>
      </section>

      <section className="section section-work" id="work"><div className="shell">
        <div className="section-label"><span>04 / PUBLIC WORK</span><span>CONNECTED TO GITHUB</span></div>
        <div className="work-heading"><div><p className="eyebrow">A LIVE WINDOW INTO MY CODE</p><h2>Repository<br /><em>shelf.</em></h2></div><p>These cards load from my public GitHub account. Forked repositories are labelled clearly so upstream work is not presented as original authorship.</p></div>
        <GithubProjects />
      </div></section>

      <section className="section shell experience-section">
        <div className="section-label"><span>05 / PROFESSIONAL EXPERIENCE</span><span>SELECTED SYSTEMS CONTEXT</span></div>
        <div className="experience-grid"><div><p className="eyebrow">PRODUCTION ENGINEERING</p><h2>Real workflows.<br /><em>Real constraints.</em></h2></div><div className="experience-copy"><p className="large-copy">Backend work is business logic made dependable.</p><p>My professional experience includes backend development for multi-module service platforms, where booking lifecycles, provider assignment, subscriptions, pricing, notifications, and third-party integrations must work together without breaking existing flows.</p><div className="experience-note"><span className="note-mark">↗</span><p>Company and client implementation details are intentionally kept private. This portfolio describes the engineering problem space without publishing proprietary code, credentials, or customer information.</p></div></div></div>
      </section>

      <footer className="footer" id="contact"><div className="shell">
        <div className="section-label"><span>LET&apos;S CONNECT</span><span>END OF PAGE / START OF A CONVERSATION</span></div>
        <div className="footer-main"><div><p className="eyebrow">HAVE A GOOD ENGINEERING PROBLEM?</p><h2>Let&apos;s make<br /><em>it work.</em></h2></div><div className="footer-contact"><p>I&apos;m interested in thoughtful teams, meaningful backend challenges, and conversations about building better systems.</p><a className="contact-link" href="https://github.com/AbhishekRGoud" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a><a className="contact-link" href="https://github.com/AbhishekRGoud?tab=repositories" target="_blank" rel="noreferrer">PROJECTS <span>↗</span></a></div></div>
        <div className="footer-bottom"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">AG</span><span>ABHISHEK<br />GOUD<span className="wordmark-dot">.</span></span></a><span>DESIGNED WITH INTENT · BUILT WITH CODE</span><a href="#top">BACK TO TOP ↑</a></div>
      </div></footer>
    </main>
  );
}
