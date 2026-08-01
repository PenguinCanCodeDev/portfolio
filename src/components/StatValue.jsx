import { useEffect, useRef, useState } from 'react';

// "300+" -> animated counter on scroll into view; non-numeric values render as-is
export default function StatValue({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);

  useEffect(() => {
    if (!match || !ref.current) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number.parseInt(numStr.replace(/,/g, ''), 10);
    const el = ref.current;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const duration = 1200;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(`${prefix}${Math.round(target * eased).toLocaleString()}${suffix}`);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
