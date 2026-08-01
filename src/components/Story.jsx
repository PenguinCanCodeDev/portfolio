import idPic from '../assets/id_pic.jpg';

const MINI_STATS = [
  { n: '4', l: 'years building' },
  { n: '3', l: 'domains: mobile, web, ML' },
  { n: '1', l: 'faculty-adopted system' },
];

const SKILLS = [
  'Python',
  'JavaScript / TypeScript',
  'React Native (Expo)',
  'Next.js',
  'Django & DRF',
  'PostgreSQL',
  'Supabase',
  'TensorFlow / Keras',
  'Streamlit',
  'Paystack API',
  'Cloudinary',
];

export default function Story() {
  return (
    <section className="sec" id="story" style={{ background: 'var(--bg-soft)' }}>
      <div className="wrap">
        <div className="sec-head rv" style={{ marginBottom: 44 }}>
          <span className="eyebrow">
            <span className="bar" />
            My story
          </span>
          <h2>
            A little about <span className="accent">me</span>.
          </h2>
        </div>
        <div className="journey-grid">
          <div className="journey-photo rv">
            <img src={idPic} alt="Imiefan Iro-Aghedo" />
            <div className="badge">
              <div className="n">9</div>
              <div className="l">products shipped</div>
            </div>
          </div>
          <div className="rv" style={{ transitionDelay: '.1s' }}>
            <p className="story-p1">
              I'm Imiefan. Most people know me as ID. I'm a First Class Computer Science graduate of Benson
              Idahosa University (2026), and the founder of Penguins Can Code, where I've shipped nine products
              across mobile, web, and machine learning.
            </p>
            <p className="story-p">
              My work spans a peer-to-peer file-sharing app built from scratch, a GPA analytics platform used by
              200+ students, and a deep-learning model that detects pancreatic cancer from CT scans with zero
              false negatives. One of my systems, the L300/LSC companion app, was adopted by my university's
              faculty for their 2026/2027 leadership program.
            </p>
            <p className="story-p">
              I care less about demos and more about things that actually get used: real students, real faculty,
              real numbers.
            </p>
            <div className="journey-mini">
              {MINI_STATS.map((m) => (
                <div className="m" key={m.l}>
                  <div className="n">{m.n}</div>
                  <div className="l">{m.l}</div>
                </div>
              ))}
            </div>
            <div className="skill-tags">
              {SKILLS.map((s) => (
                <span className="skill-tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
