import { useInView } from '../../hooks/useInView';
import { timeline } from '../../data/timeline';
import { SectionDivider } from '../common/SectionDivider';
import { SectionHeading } from '../common/SectionHeading';
import { NeonPulseLine } from '../effects/NeonPulseLine';

export const Timeline = () => {
  const [ref, isInView] = useInView();

  return (
    <>
      <NeonPulseLine />
      <section id="story" className="relative overflow-hidden bg-gradient-to-b from-ink-950 to-ink-900 py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <SectionHeading eyebrow="Our Story" title="From Market Stall to Your Doorstep">
              How a folding table of bread and crisps ended up{' '}
              <span className="font-semibold text-emerald-400">selling soap</span>.
            </SectionHeading>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-3 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-emerald-400 via-lime-300 to-amber-300 md:left-1/2"
            />

            {/* One column beside the line on phones, alternating sides from md up. */}
            <ol className="space-y-8 md:space-y-12">
              {timeline.map((item, index) => {
                const onLeft = index % 2 === 0;
                return (
                  <li
                    key={item.id}
                    className={`relative pl-10 transition duration-1000 md:w-1/2 ${
                      onLeft ? 'md:pl-0 md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                    } ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-3 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink-950 bg-lime-300 ${
                        onLeft ? 'md:left-full' : 'md:left-0'
                      }`}
                    />
                    <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition duration-500 hover:ring-emerald-400/40 sm:p-8">
                      <p className="text-brand-gradient mb-3 inline-block font-display text-4xl md:text-5xl">{item.year}</p>
                      <h3 className="mb-3 text-xl font-bold text-white">{item.title}</h3>
                      <p className="leading-relaxed text-gray-300">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
};
