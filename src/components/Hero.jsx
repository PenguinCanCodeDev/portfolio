export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-glow" />
      <div className="wrap">
        <span className="pill rv">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.4 6.9L21 11l-6.6 2.1L12 20l-2.4-6.9L3 11l6.6-2.1z" />
          </svg>
          BIU · First Class Graduate, 2026 · Available for work
        </span>
        <h1 className="rv" style={{ transitionDelay: '.08s' }}>
          <span className="accent">Nine</span> products shipped. One got adopted by my university's faculty.
        </h1>
        <p className="sub rv" style={{ transitionDelay: '.16s' }}>
          I'm Imiefan. Most people call me ID. Founder of Penguins Can Code, First Class Computer Science graduate
          of Benson Idahosa University. I build things that get used, not just demoed.
        </p>
        <div className="cta-row rv" style={{ transitionDelay: '.24s' }}>
          <a href="#work" className="btn btn-primary">
            See the work <span className="arr">→</span>
          </a>
          <a href="mailto:penguinscancode@gmail.com" className="btn btn-outline">
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
