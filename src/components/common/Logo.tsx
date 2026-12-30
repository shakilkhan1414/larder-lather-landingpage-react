import { site } from '../../data/site';

export const Logo = () => (
  <a href="#home" className="inline-flex items-center gap-3 rounded-lg">
    <img src="/favicon.svg" alt="" width={40} height={40} className="h-10 w-10" />
    <span className="text-brand-gradient whitespace-nowrap font-display text-2xl tracking-[0.08em] sm:text-3xl">
      {site.name}
    </span>
  </a>
);
