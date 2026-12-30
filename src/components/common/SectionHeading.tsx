import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export const SectionHeading = ({ eyebrow, title, children }: SectionHeadingProps) => (
  <>
    <p className="mb-4 text-sm font-bold uppercase tracking-widest text-emerald-400">{eyebrow}</p>
    <h2 className="mb-6 font-display text-4xl leading-tight tracking-wide text-white md:text-5xl">{title}</h2>
    <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-300">{children}</p>
  </>
);
