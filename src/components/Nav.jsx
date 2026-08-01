import { useEffect, useRef } from 'react';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#story', label: 'About' },
];

function smoothScroll(e, href) {
  if (!href.startsWith('#') || href.length < 2) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => navRef.current?.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="nav" ref={navRef}>
      <div className="wrap">
        <a href="#top" className="brand" onClick={(e) => smoothScroll(e, '#top')}>
          Imiefan<span className="dot">.</span>
        </a>
        <div className="nav-links">
          {NAV_LINKS.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => smoothScroll(e, n.href)}>
              {n.label}
            </a>
          ))}
          <a href="mailto:penguinscancode@gmail.com" className="btn btn-primary">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
