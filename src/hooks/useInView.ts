import { useEffect, useRef, useState, type RefObject } from 'react';

/** Returns a ref and a flag that turns true, once, when the element scrolls into view. */
export const useInView = (): [RefObject<HTMLDivElement>, boolean] => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      // The tall top margin also counts elements already scrolled past, so a fast jump never leaves content hidden.
      { threshold: 0.1, rootMargin: '100000px 0px 0px 0px' },
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
};
