import { useRef, useState, type MouseEvent } from 'react';
import { useInView } from '../../hooks/useInView';
import { products, type Product } from '../../data/products';
import { SectionDivider } from '../common/SectionDivider';
import { SectionHeading } from '../common/SectionHeading';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/dialog';
import { Tilt3D } from '../effects/Tilt3D';
import { HoloBorder } from '../effects/HoloBorder';
import { NeonPulseLine } from '../effects/NeonPulseLine';
import { MeshGradient } from '../effects/MeshGradient';

export const Products = () => {
  const [ref, isInView] = useInView();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const goToContact = useRef(false);
  const openedFrom = useRef<HTMLButtonElement | null>(null);

  const handleViewProduct = (product: Product, e: MouseEvent<HTMLButtonElement>) => {
    openedFrom.current = e.currentTarget;
    goToContact.current = false;
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleAsk = () => {
    goToContact.current = true;
    setOpen(false);
  };

  // The cards share one dialog, so focus has to be handed back by hand.
  const handleCloseAutoFocus = (e: Event) => {
    e.preventDefault();
    if (!goToContact.current) {
      openedFrom.current?.focus();
      return;
    }
    document.getElementById('contact')?.scrollIntoView();
    document.getElementById('contact-name')?.focus({ preventScroll: true });
  };

  return (
    <>
      <NeonPulseLine />
      <section id="products" className="relative overflow-hidden bg-gradient-to-b from-ink-950 to-ink-900 py-20">
        <MeshGradient />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <SectionHeading eyebrow="The Range" title="On the Shelf">
              Six things we reach for every day, half for the <span className="font-semibold text-emerald-400">kitchen</span>{' '}
              and half for the <span className="font-semibold text-emerald-400">home</span>.
            </SectionHeading>
          </div>

          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.id}>
                <HoloBorder
                  className={`h-full transition duration-700 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Tilt3D
                    className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-ink-800 shadow-xl ring-1 ring-white/10"
                    intensity={6}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt=""
                        width={1024}
                        height={1024}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-1000 motion-safe:group-hover:scale-105"
                      />
                      <p className="absolute right-4 top-4 rounded-full bg-ink-950/80 px-4 py-2 text-xs font-bold text-emerald-300">
                        {product.category}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="mb-2 text-xl font-bold text-white">{product.name}</h3>
                      <p className="mb-4 text-sm leading-relaxed text-gray-300">{product.description}</p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                        <p className="text-lg font-bold text-amber-300">{product.price}</p>
                        <button
                          type="button"
                          onClick={(e) => handleViewProduct(product, e)}
                          aria-label={`View details: ${product.name}`}
                          className="btn-brand px-5 py-3 text-sm"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </Tilt3D>
                </HoloBorder>
              </li>
            ))}
          </ul>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-4xl" onCloseAutoFocus={handleCloseAutoFocus}>
            {selectedProduct && (
              <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                <img
                  src={selectedProduct.image}
                  alt=""
                  width={1024}
                  height={1024}
                  className="max-h-[40dvh] w-full rounded-2xl object-cover md:aspect-square md:max-h-none"
                />
                <div className="flex flex-col justify-center">
                  <p className="mb-3 text-sm font-bold uppercase tracking-wider text-emerald-400">{selectedProduct.category}</p>
                  <DialogTitle className="font-display text-3xl tracking-wide text-white md:text-4xl">
                    {selectedProduct.name}
                  </DialogTitle>
                  <p className="mt-2 text-xl font-bold text-amber-300">{selectedProduct.price}</p>
                  <DialogDescription className="mt-4 leading-relaxed text-gray-200">
                    {selectedProduct.description}
                  </DialogDescription>
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-gray-300 marker:text-emerald-400">
                    {selectedProduct.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <button type="button" onClick={handleAsk} className="btn-brand mt-7 w-full px-8 py-4">
                    Ask About This Product
                  </button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </section>
      <SectionDivider />
    </>
  );
};
