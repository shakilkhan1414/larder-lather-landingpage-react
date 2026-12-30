export const NeonPulseLine = () => (
  <div aria-hidden="true" className="relative h-1 w-full overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
    <div className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent opacity-0 motion-safe:animate-pulse-line" />
  </div>
);
