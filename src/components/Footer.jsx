function smoothScroll(e, href) {
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <span>
          © {year} Imiefan Iro-Aghedo · Penguins Can Code ·{' '}
          <a href="mailto:penguinscancode@gmail.com">penguinscancode@gmail.com</a>
        </span>
        <a href="#top" className="totop" aria-label="Back to top" onClick={(e) => smoothScroll(e, '#top')}>
          ↑
        </a>
      </div>
    </footer>
  );
}
