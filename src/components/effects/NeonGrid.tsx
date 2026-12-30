export const NeonGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-60"
    style={{
      backgroundImage:
        'linear-gradient(rgba(52, 211, 153, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, 0.08) 1px, transparent 1px)',
      backgroundSize: '50px 50px',
    }}
  />
);
