import { useState } from 'react';
import { ChevronRight, Pause, Play } from 'lucide-react';
import { useParallax } from '../../hooks/useParallax';
import { NeonGrid } from '../effects/NeonGrid';
import { ParticlesCanvas } from '../effects/ParticlesCanvas';
import { Spotlight } from '../effects/Spotlight';

const marqueeText = 'SNACKS • BAKERY • PANTRY • HAND WASH • SHAMPOO • HOME CARE • ';

export const Hero = () => {
  const parallaxOffset = useParallax(0.5);
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-b from-ink-800 via-ink-900 to-ink-950"
    >
      <ParticlesCanvas />
      <NeonGrid />
      <Spotlight />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}>
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald-500 opacity-20 blur-3xl motion-safe:animate-blob" />
        </div>
        <div className="absolute inset-0" style={{ transform: `translateY(${parallaxOffset * 0.5}px)` }}>
          <div className="absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-amber-500 opacity-10 blur-3xl [animation-delay:2s] motion-safe:animate-blob" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 text-center sm:px-6 md:pt-32 lg:px-8">
        <div className="motion-safe:animate-fade-in-up">
          <p className="mb-6 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-emerald-300 sm:text-sm">
            Pantry &amp; bath essentials
          </p>

          <h1 className="mb-6 font-display text-6xl leading-none tracking-wide sm:text-7xl md:text-8xl">
            <span className="text-brand-gradient block">Stock the larder.</span>
            <span className="mt-2 block text-white">Load up on lather.</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg font-light leading-relaxed text-gray-200 md:text-xl">
            Everyday snacks, fresh bread and gentle bath and home care from one small shop, delivered across Dubai.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <a href="#products" className="btn-brand h-14 w-64">
              Shop the Range
              <ChevronRight size={20} aria-hidden="true" />
            </a>
            <a
              href="#story"
              className="inline-flex h-14 w-64 items-center justify-center rounded-xl bg-white/5 font-semibold text-white ring-2 ring-white/20 transition duration-300 hover:bg-white/10 hover:ring-white/40"
            >
              Read Our Story
            </a>
          </div>
        </div>

        <img
          src="/images/hero-lineup.svg"
          alt="The Larder & Lather range: sliced loaf, two bags of snacks, kitchen spray, shampoo and hand wash"
          width={1700}
          height={640}
          fetchPriority="high"
          className="mx-auto mt-12 h-auto w-full max-w-4xl"
        />
      </div>

      <div className="relative z-10 mt-10 flex items-center border-y border-white/10 bg-ink-950/60">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="w-max whitespace-pre py-4 font-display text-4xl tracking-wider text-white/70 motion-safe:animate-marquee md:text-5xl"
            style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}
          >
            {marqueeText.repeat(6)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMarqueePaused(!marqueePaused)}
          aria-label={marqueePaused ? 'Play scrolling text' : 'Pause scrolling text'}
          className="mx-3 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 motion-reduce:hidden"
        >
          {marqueePaused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
    </section>
  );
};
