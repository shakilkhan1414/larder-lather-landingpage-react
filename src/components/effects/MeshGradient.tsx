const blobs = [
  { color: 'rgba(52, 211, 153, 0.4)', position: { top: '10%', left: '20%' }, delay: '0s' },
  { color: 'rgba(163, 230, 53, 0.4)', position: { top: '50%', right: '20%' }, delay: '5s' },
  { color: 'rgba(251, 191, 36, 0.4)', position: { bottom: '10%', left: '40%' }, delay: '10s' },
];

export const MeshGradient = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
    {blobs.map((blob) => (
      <div
        key={blob.color}
        className="absolute h-96 w-96 rounded-full blur-3xl motion-safe:animate-mesh"
        style={{
          background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
          animationDelay: blob.delay,
          ...blob.position,
        }}
      />
    ))}
  </div>
);
