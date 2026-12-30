import { navLinks, site } from '../../data/site';
import { Logo } from './Logo';

export const Footer = () => (
  <footer className="border-t border-emerald-400/20 bg-ink-950 pb-8 pt-12 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-gray-400">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-bold uppercase tracking-wider text-emerald-400">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-x-6 text-gray-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-block py-1.5 transition-colors duration-300 hover:text-emerald-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-bold uppercase tracking-wider text-emerald-400">Say Hello</h2>
          <ul className="space-y-3 text-gray-400">
            <li>
              <a href={`mailto:${site.email}`} className="break-words transition-colors duration-300 hover:text-emerald-400">
                {site.email}
              </a>
            </li>
            <li>{site.hours}</li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. A fictional brand made for this demo.
        </p>
      </div>
    </div>
  </footer>
);
