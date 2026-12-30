/** Slanted wedge that carries the previous section's colour into the next one. */
export const SectionDivider = () => (
  <svg
    className="pointer-events-none -mt-px block h-10 w-full fill-ink-900"
    viewBox="0 0 100 10"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <polygon points="0,0 100,0 100,10" />
  </svg>
);
