import { useInView } from '../../hooks/useInView';
import { products } from '../../data/products';
import { SectionHeading } from '../common/SectionHeading';
import { NeonPulseLine } from '../effects/NeonPulseLine';

export const Gallery = () => {
  const [ref, isInView] = useInView();

  return (
    <>
      <NeonPulseLine />
      <section id="gallery" className="relative overflow-hidden bg-ink-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <SectionHeading eyebrow="Gallery" title="Packaging Worth Leaving Out">
              Every pack is designed to look <span className="font-semibold text-emerald-400">at home</span> on an open shelf.
            </SectionHeading>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {products.map((product, index) => (
              <li
                key={product.id}
                className={`group relative aspect-square overflow-hidden rounded-2xl transition duration-700 ${
                  isInView ? 'opacity-100' : 'scale-90 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img
                  src={product.image}
                  alt={`${product.name} packaging`}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                />
              </li>
            ))}
          </ul>

          <div className="mt-12 text-center">
            <a href="#products" className="btn-brand px-10 py-4 text-lg">
              Back to the Range
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
