import {useEffect} from 'react';
import {useReducedMotion} from 'framer-motion';

export default function SiteMotion() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('main > section:not(.hero), footer.closing');
    const dropdowns = document.querySelectorAll('.heaven-blessings, .mameru-family');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target.matches('details')) {
          entry.target.classList.toggle('sparkle-active', entry.isIntersecting);
          return;
        }
        if (!entry.isIntersecting) return;
        entry.target.classList.add('section-arrived');
        observer.unobserve(entry.target);
      });
    }, {threshold: 0, rootMargin: '0px 0px -40px 0px'});
    sections.forEach(section => observer.observe(section));
    dropdowns.forEach(dropdown => observer.observe(dropdown));
    return () => {
      observer.disconnect();
      sections.forEach(section => section.classList.remove('section-arrived'));
      dropdowns.forEach(dropdown => dropdown.classList.remove('sparkle-active'));
    };
  }, [reduced]);
  return null;
}
