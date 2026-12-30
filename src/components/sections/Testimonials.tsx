import { Star } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { testimonials } from '../../data/testimonials';
import { SectionHeading } from '../common/SectionHeading';
import { HoloBorder } from '../effects/HoloBorder';
import { NeonPulseLine } from '../effects/NeonPulseLine';
import { MeshGradient } from '../effects/MeshGradient';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

export const Testimonials = () => {
  const [ref, isInView] = useInView();

  return (
    <>
      <NeonPulseLine />
      <section id="testimonials" className="relative overflow-hidden bg-ink-950 py-20">
        <MeshGradient />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <SectionHeading eyebrow="Testimonials" title="Regulars, in Their Own Words">
              A few notes from the people who <span className="font-semibold text-emerald-400">keep coming back</span>.
            </SectionHeading>
          </div>

          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <li key={testimonial.id}>
                <HoloBorder
                  className={`h-full transition duration-700 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <figure className="relative flex h-full flex-col rounded-3xl bg-gradient-to-br from-ink-900 to-ink-800 p-6 ring-1 ring-emerald-400/20 sm:p-8">
                    <div role="img" aria-label={`Rated ${testimonial.rating} out of 5`} className="mb-6 flex gap-1">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} size={20} className="fill-amber-300 text-amber-300" />
                      ))}
                    </div>
                    <blockquote className="mb-8 text-lg leading-relaxed text-gray-200">{testimonial.content}</blockquote>
                    <figcaption className="mt-auto flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-lime-300 text-lg font-bold text-ink-950"
                      >
                        {initials(testimonial.name)}
                      </span>
                      <span>
                        <span className="block text-lg font-bold text-white">{testimonial.name}</span>
                        <span className="block text-sm text-gray-300">{testimonial.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </HoloBorder>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
