export default function Contact() {
  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">
              <span className="bar" />
              Let's talk
            </span>
            <h2 style={{ marginTop: 18 }}>
              Ready to <span className="accent">build</span> something?
            </h2>
            <p>Tell me what you're working on. I'll get back to you with how to move it forward.</p>
          </div>
          <div className="actions">
            <a href="mailto:penguinscancode@gmail.com" className="btn btn-primary btn-lg">
              Email me <span className="arr"> →</span>
            </a>
            <a
              href="https://github.com/PenguinCanCodeDev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg"
              style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)', background: 'transparent', border: '2px solid rgba(255,255,255,.25)' }}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
