import React, { useEffect, useState, useRef } from 'react';
import idPic from './assets/id_pic.jpg';
import pccLogo from './assets/pcc_logo.png';

function App() {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const words = [
    "Tech Entrepreneur",
    "Strategic Problem Solver",
    "Machine Learning Engineer",
    "Software Developer",
    "Automation Architect",
    "Systems Connector",
    "Real-World Builder",
    "UI/UX Designer and Graphic Designer",
    "Junior Cyber Security Analyst"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      let currentWord = words[wordIndex];
      if (isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText.length === currentWord.length) {
          setIsDeleting(true);
        }
      }
    }, isDeleting ? (displayText.length === 0 ? 500 : 50) : (displayText.length === words[wordIndex].length ? 2000 : 100));

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex, words]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, {
      threshold: 0.1
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="portfolio">
      <nav>
        <div className="logo">
          <img src={pccLogo} alt="PCC Logo" />
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <header id="home" className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Driven by impact</span>
          <h1>Turning simple ideas into permanent, automated solutions that make life easier.</h1>
          <p className="hero-intro">I'm a software developer who codes, connects, and automates. I take the challenges of life from the basic to the complex and build systems that fix them once and for all. I turn strategy into code, launch scalable products, and help teams move quickly without sacrificing quality.</p>
          <p id="typewriter" className="typewriter-text">{displayText}<span className="cursor">|</span></p>
          <div className="cta-buttons">
            <a href="#projects" className="btn primary">See My Work</a>
            <a href="#contact" className="btn secondary">Let's Talk</a>
          </div>
          
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-photo">
              <img src={idPic} alt="Profile photo" />
            </div>
            <div className="profile-meta">
              <p className="label">Lead Developer</p>
              <h2>Penguins Can Code</h2>
              <p>Designing secure, intuitive, and scalable systems for teams that need reliable results.</p>
              <div className="profile-links">
                <a href="#projects">See Projects</a>
                <a href="#about">About Me</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="about-section hidden">
        <div className="container about-grid">
          <div className="about-copy">
            <h2>About <span className="highlight">Me</span></h2>
            <p>I am a software developer focused on building for longevity. I specialize in transforming real-world complexities into automated, reliable systems. Currently, I am also seeking an engineering partner to help pioneer a <strong>new source of energy</strong>. Whether you are a student, an expert, or have a challenge that needs a permanent fix, let's connect and build the future together.</p>
          </div>
          <div className="about-highlights">
            <div className="stat-card">
              <h3>Trusted by teams</h3>
              <p>Collaborated with startups and enterprise teams to deliver polished applications and cloud infrastructure.</p>
            </div>
            <div className="stat-card">
              <h3>Product-first approach</h3>
              <p>Every solution begins with user needs, technical clarity, and business value.</p>
            </div>
            <div className="stat-card">
              <h3>AI & automation</h3>
              <p>From predictive models to intelligent workflows, I make data-driven systems that simplify complexity.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section hidden">
        <div className="container">
          <h2>Technical <span className="highlight">Arsenal</span></h2>
          <div className="skills-grid">
            <div className="skill-tag">Python & Django</div>
            <div className="skill-tag">Next & Tailwind</div>
            <div className="skill-tag">Machine Learning</div>
            <div className="skill-tag">Cyber Security</div>
            <div className="skill-tag">UI/UX Strategy</div>
            <div className="skill-tag">PostgreSQL, SQLite & Supabase</div>
            <div className="skill-tag">Automation</div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section hidden">
        <div className="container">
          <h2>Featured <span className="highlight">Projects</span></h2>
          <div className="project-grid">
            <div className="project-card">
              <div className="project-content">
                <h3>Waddle</h3>
                <p className="tech-stack">Electron | Python | P2P Networking</p>
                <p>A landing and waitlist page for a mobile messaging and file-sharing app focusing on peer-to-peer (P2P) transfers without internet connectivity.</p>
                <a href="https://waddle-waitlist-flax.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>Quantum GPA</h3>
                <p className="tech-stack">Django | Supabase | PostgreSQL</p>
                <p>A specialized tool for students to calculate and track their Cumulative Grade Point Average (CGPA) with instant academic performance insights.</p>
                <a href="https://quantum-gpa.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>QR Penguin</h3>
                <p className="tech-stack">Django | QR Integration | Render</p>
                <p>A robust attendance management platform that utilizes QR code integration to automate tracking and reduce manual paperwork for organizations.</p>
                <a href="http://qrpenguin.site/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>OZ Grills</h3>
                <p className="tech-stack">Vite | Tailwind | Digital Storefront</p>
                <p>A web-based platform for a culinary brand, serving as a digital storefront and menu showcase for seamless customer interaction.</p>
                <a href="https://oz-grills.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>Medical AI Predictor</h3>
                <p className="tech-stack">Python | EfficientNet | Streamlit</p>
                <p>A data-driven healthcare project that uses machine learning to analyze medical signals and predict the likelihood of pancreatic cancer.</p>
                <a href="https://github.com/PenguinCanCodeDev/pancreatic-cancer-prediction" target="_blank" rel="noopener noreferrer" className="project-link">View Code →</a>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>Honey Pot System</h3>
                <p className="tech-stack">Bash | Linux | Network Security</p>
                <p>An active defense system that detects, logs, and isolates malicious traffic to protect core infrastructure through strategic decoy deployment.</p>
                <a href="#" className="project-link">Learn More →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section hidden">
        <div className="container contact-card">
          <h2>Let's <span className="highlight">Connect</span></h2>
          <p>Ready to build something that performs beautifully and scales reliably? Send a message and let's get started.</p>
          <a href="mailto:penguinscancode@gmail.com?subject=I%20saw%20your%20portfolio&body=I%20saw%20your%20portfolio%20and%20I%20would%20want%20..." className="btn primary">Email Me</a>
        </div>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} 
          <a href="https://penguinscancode.onrender.com/"> Penguins Can Code </a>
          All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
