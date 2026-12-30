import { useInView } from '../../hooks/useInView';
import { features } from '../../data/features';
import { SectionHeading } from '../common/SectionHeading';
import { Tilt3D } from '../effects/Tilt3D';
import { HoloBorder } from '../effects/HoloBorder';
import { NeonPulseLine } from '../effects/NeonPulseLine';
import { MeshGradient } from '../effects/MeshGradient';

export const Features = () => {
  const [ref, isInView] = useInView();

  return (
    <>
      <NeonPulseLine />
      <section id="features" className="relative overflow-hidden bg-ink-950 py-20">
        <MeshGradient />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <SectionHeading eyebrow="Why Shop With Us" title="Small Shop, High Standards">
              The basics done <span className="font-semibold text-emerald-400">properly</span>, from the first click to the
              front door.
            </SectionHeading>
          </div>

          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ id, title, description, icon: Icon }, index) => (
              <li key={id}>
                <HoloBorder
                  className={`h-full transition duration-700 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Tilt3D
                    className="relative h-full rounded-3xl bg-gradient-to-br from-ink-900 to-ink-800 p-8 ring-1 ring-emerald-400/20"
                    intensity={6}
                  >
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-300 text-ink-950 transition-transform duration-500 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-110">
                      <Icon size={32} aria-hidden="true" />
                    </div>
                    <h3 className="mb-4 text-xl font-bold text-white">{title}</h3>
                    <p className="leading-relaxed text-gray-300">{description}</p>
                  </Tilt3D>
                </HoloBorder>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
