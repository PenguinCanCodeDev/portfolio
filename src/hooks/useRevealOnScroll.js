import { useEffect } from 'react';

// Adds the "in" class to every ".rv" element as it scrolls into view.
export function useRevealOnScroll() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll('.rv'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    reveals.forEach((el) => observer.observe(el));

    // Safety net: never leave content invisible if something goes wrong
    const failsafe = setTimeout(() => {
      reveals.forEach((el) => el.classList.add('in'));
    }, 2600);

    return () => {
      observer.disconnect();
      clearTimeout(failsafe);
    };
  }, []);
}
