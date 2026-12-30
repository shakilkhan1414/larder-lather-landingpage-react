import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { site } from '../../data/site';
import { NeonPulseLine } from '../effects/NeonPulseLine';

const contactCards = [
  { icon: Mail, title: 'Email Us', lines: [site.email, site.supportEmail] },
  { icon: Phone, title: 'Call Us', lines: [site.phone, site.hours] },
  { icon: MapPin, title: 'Find Us', lines: [site.location] },
];

export const Contact = () => {
  const [ref, isInView] = useInView();
  const [submitted, setSubmitted] = useState(false);

  // There is no backend. Replace this with a request to your own endpoint.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <>
      <NeonPulseLine />
      <section
        id="contact"
        className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-teal-900 to-ink-900 py-20 text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-16 text-center transition duration-1000 ${isInView ? 'opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-lime-300">Get in Touch</p>
            <h2 id="contact-heading" className="mb-6 font-display text-4xl leading-tight tracking-wide md:text-5xl">
              Contact Us
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/90">
              A question about an order, an ingredient or a scent? Send us a note.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <ul className="space-y-6">
              {contactCards.map(({ icon: Icon, title, lines }) => (
                <li key={title} className="flex items-start gap-4 rounded-2xl bg-white/10 p-5 sm:gap-6 sm:p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-2 text-xl font-bold">{title}</h3>
                    {lines.map((line) => (
                      <p key={line} className="break-words text-white/90">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <form
              method="post"
              aria-labelledby="contact-heading"
              className="space-y-5"
              onSubmit={handleSubmit}
              onInput={() => setSubmitted(false)}
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-semibold">
                    Name (required)
                  </label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required className="field" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-semibold">
                    Email (required)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    className="field"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-2 block font-semibold">
                  Subject
                </label>
                <input id="contact-subject" name="subject" type="text" className="field" />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block font-semibold">
                  Message (required)
                </label>
                <textarea id="contact-message" name="message" rows={5} required className="field resize-y" />
              </div>
              <button type="submit" className="btn-brand w-full px-8 py-4 text-lg">
                Send Message
              </button>
              <p role="status" className="min-h-6 text-center font-medium text-lime-200">
                {submitted && 'Thanks! This is a demo form, so your message was not actually sent.'}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
