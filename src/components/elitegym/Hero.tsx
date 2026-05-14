import { useEffect, useState } from 'react';

const stats = [
  { value: '3000+', label: 'Sq Ft' },
  { value: '50+', label: 'Equipment' },
  { value: '10+', label: 'Trainers' },
  { value: '5★', label: 'Google' },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end pb-16 sm:pb-24 pt-16 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-brutalist.jpg"
          alt="Heavy lifting at Elite Gym"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.55)' }}
        />
        {/* Gradient overlay — stronger at bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        {/* Red corner accent */}
        <div
          className="absolute bottom-0 right-0 w-1/3 h-1/3 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at bottom right, rgba(220,38,38,0.15) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-end">
        {/* Red accent label */}
        <div
          className="mb-4"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
          }}
        >
          <span className="inline-flex items-center gap-2 text-[#DC2626] text-xs font-bold uppercase tracking-[0.3em]">
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 bg-[#DC2626]" />
            </span>
            Kundasale's Premier Gym
          </span>
        </div>

        {/* H1 */}
        <h1
          className="text-display-hero text-white mb-6 max-w-4xl"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
          }}
        >
          Real Work.<br />
          <span className="text-[#DC2626]">Real Results.</span>
        </h1>

        {/* Sub-header */}
        <p
          className="text-[#D1D5DB] text-lg sm:text-xl max-w-xl mb-10 font-body"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.6s ease 0.35s, transform 0.6s ease 0.35s',
          }}
        >
          No gimmicks. Just heavy iron, expert programming, and proven transformations in Kundasale, Kandy.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 mb-12 sm:mb-16"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.6s ease 0.45s, transform 0.6s ease 0.45s',
          }}
        >
          <button
            onClick={() => scrollToSection('#join')}
            className="btn-mechanical-primary"
          >
            Start Training
          </button>
          <button
            onClick={() => scrollToSection('#transformations')}
            className="btn-mechanical"
          >
            View Transformations
          </button>
        </div>

        {/* Stats Bar — desktop: inline strip, mobile: 2x2 grid */}
        <div
          className="border-t border-[#222222] pt-6"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 0.6s ease 0.6s',
          }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`text-center py-4 sm:py-2 ${
                  i < stats.length - 1 ? 'border-r border-[#222222]' : ''
                } ${i >= 2 ? 'border-t sm:border-t-0 border-[#222222]' : ''}`}
              >
                <div className="font-heading text-2xl sm:text-3xl text-white leading-tight">
                  {s.value}
                </div>
                <div className="text-[10px] text-[#555555] uppercase tracking-[0.2em] mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <div className="hidden sm:flex absolute bottom-8 right-8 flex-col items-center gap-2 z-10">
        <span className="text-[9px] text-[#444444] uppercase tracking-[0.3em] rotate-90 origin-center translate-x-3">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#444444] to-transparent" />
      </div>
    </section>
  );
}
