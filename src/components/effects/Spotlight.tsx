import { useEffect, useRef } from 'react';

export const Spotlight = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(circle 600px at ${e.clientX}px ${e.clientY}px, rgba(52, 211, 153, 0.14), transparent 80%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      ref={spotlightRef}
      className="absolute inset-0 pointer-events-none z-10 hidden md:block"
      style={{
        mixBlendMode: 'screen',
        transition: 'background 0.3s ease',
      }}
    />
  );
};
