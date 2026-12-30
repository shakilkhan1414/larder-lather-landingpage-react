import { useInView } from '../../hooks/useInView';
import { NeonPulseLine } from '../effects/NeonPulseLine';
import { MeshGradient } from '../effects/MeshGradient';

const stats = [
  { value: '10+', label: 'Years on the Shelf', description: 'Trading since 2014' },
  { value: '50K+', label: 'Orders Delivered', description: 'Across every part of Dubai' },
  { value: '24h', label: 'Typical Delivery', description: 'Often on the same day' },
  { value: '7/7', label: 'Days of Support', description: 'In Arabic and English' },
];

export const Stats = () => {
  const [ref, isInView] = useInView();

  return (
    <>
      <NeonPulseLine />
      <section aria-label="Key figures" className="relative overflow-hidden bg-gradient-to-b from-ink-950 to-ink-900 py-20">
        <MeshGradient />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div ref={ref} className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-3xl bg-white/5 px-3 py-8 text-center ring-1 ring-white/10 transition duration-700 hover:ring-emerald-400/40 sm:p-8 ${
                  isInView ? 'opacity-100' : 'scale-90 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <p className="text-brand-gradient mb-3 font-display text-5xl md:text-6xl">{stat.value}</p>
                <h3 className="mb-2 font-bold text-white sm:text-lg">{stat.label}</h3>
                <p className="text-sm text-gray-300">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
