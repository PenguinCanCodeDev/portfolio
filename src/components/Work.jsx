import { projects } from '../data/projects';
import StatValue from './StatValue';

function CaseStudy({ p }) {
  return (
    <div className="work-case rv">
      <span className="ftag">{p.tag}</span>
      {p.offline && <span className="offline-badge">Currently offline</span>}
      <h2 className="case-h">{p.title}</h2>
      <p className="case-lead">{p.lead}</p>

      {p.band && p.band.length > 0 && (
        <div className="bigband">
          {p.band.map((b) => (
            <div className="b" key={b.l}>
              <div className="bn">
                <StatValue value={b.n} />
              </div>
              <div className="bl">{b.l}</div>
            </div>
          ))}
        </div>
      )}

      {p.images && p.images.length > 0 && (
        <>
          <h3 className="block-h">The receipts</h3>
          <div className="shots">
            {p.images.map((im) => (
              <figure key={im.src}>
                <img src={im.src} alt={im.caption || p.title} loading="lazy" />
                {im.caption && <figcaption>{im.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </>
      )}

      {p.columns && p.columns.length > 0 && (
        <>
          <h3 className="block-h">How it went down</h3>
          <div className="cols">
            {p.columns.map((col, i) => (
              <div className="colcard" key={col.title}>
                <div className="ck">
                  <span className="n">{String(i + 1).padStart(2, '0')}</span> {col.title}
                </div>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {p.projectLink && (
        <p style={{ marginTop: 28 }}>
          <a className="btn btn-outline" href={p.projectLink} target="_blank" rel="noopener noreferrer">
            {p.offline ? 'Visit anyway' : 'View live project'} <span className="arr">→</span>
          </a>
        </p>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow">
            <span className="bar" />
            Selected work
          </span>
          <h2>
            I'd rather <span className="accent">show you</span> than tell you.
          </h2>
          <p>Nine real, shipped products. Each case below tells the full story: the problem, what I did, and the result.</p>
        </div>
        <div className="work-cases">
          {projects.map((p) => (
            <CaseStudy p={p} key={p.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
