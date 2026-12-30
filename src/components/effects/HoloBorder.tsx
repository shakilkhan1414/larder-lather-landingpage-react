import type { CSSProperties, ReactNode } from 'react';

interface HoloBorderProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** Adds a coloured rim around a card while it is hovered. */
export const HoloBorder = ({ children, className = '', style }: HoloBorderProps) => (
  <div className={`group relative ${className}`} style={style}>
    <div
      aria-hidden="true"
      className="absolute -inset-0.5 rounded-[1.625rem] bg-gradient-to-br from-emerald-400 via-lime-300 to-amber-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    />
    {children}
  </div>
);
