import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Transformations', href: '#transformations', num: '01' },
  { label: 'Equipment', href: '#equipment', num: '02' },
  { label: 'Macros', href: '#macro-calculator', num: '03' },
  { label: 'Crowd Meter', href: '#crowd-meter', num: '04' },
  { label: 'Reviews', href: '#reviews', num: '05' },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'auto' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-none"
        style={{
          background: scrolled ? '#000000' : 'rgba(0,0,0,0.85)',
          borderBottom: scrolled ? '1px solid #222222' : '1px solid transparent',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('#hero')}
              className="flex flex-col items-start group"
            >
              <span className="font-heading text-2xl tracking-tight text-white leading-none group-hover:text-[#DC2626] transition-none">
                BODYLAB
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#555555] uppercase">
                Fitness Network
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="relative text-sm text-[#9CA3AF] hover:text-white transition-none uppercase tracking-wider group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#DC2626] group-hover:w-full transition-none" />
                </button>
              ))}
              <button
                onClick={() => scrollToSection('#join')}
                className="btn-mechanical-primary text-xs py-2.5 px-5"
              >
                Join Now
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex flex-col gap-[5px] p-2 relative z-[110]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <span
                className="block h-[2px] bg-white transition-none"
                style={{
                  width: '24px',
                  transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
                }}
              />
              <span
                className="block h-[2px] bg-white"
                style={{
                  width: '24px',
                  opacity: isMobileMenuOpen ? 0 : 1,
                  transition: 'none',
                }}
              />
              <span
                className="block h-[2px] bg-white"
                style={{
                  width: '24px',
                  transform: isMobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
                  transition: 'none',
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu — full-screen cinematic overlay */}
      <div
        className="fixed inset-0 z-[100] md:hidden"
        style={{
          background: '#000000',
          transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: isMobileMenuOpen
            ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.3s cubic-bezier(0.55, 0, 1, 0.45)',
        }}
      >
        {/* Red accent bar on left */}
        <div className="absolute left-0 top-0 w-1 h-full bg-[#DC2626]" />

        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="font-heading text-[35vw] uppercase leading-none"
            style={{ WebkitTextStroke: '1px #111111', color: 'transparent' }}
          >
            BL
          </span>
        </div>

        <div className="relative flex flex-col h-full px-8 pt-24 pb-8">
          {/* Nav Links with stagger */}
          <nav className="flex flex-col gap-0">
            {navLinks.map((link, i) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="group flex items-baseline gap-4 py-4 border-b border-[#1a1a1a] text-left"
                style={{
                  transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(40px)',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transition: isMobileMenuOpen
                    ? `transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${0.1 + i * 0.07}s, opacity 0.3s ease ${0.1 + i * 0.07}s`
                    : 'none',
                }}
              >
                <span className="text-[#333333] text-xs font-mono tracking-wider w-6 shrink-0">
                  {link.num}
                </span>
                <span className="font-heading text-4xl text-white uppercase tracking-tight group-hover:text-[#DC2626] transition-none leading-none">
                  {link.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Join CTA */}
          <div
            className="mt-auto"
            style={{
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: isMobileMenuOpen
                ? 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.5s, opacity 0.3s ease 0.5s'
                : 'none',
            }}
          >
            <button
              onClick={() => scrollToSection('#join')}
              className="btn-mechanical-primary w-full justify-center text-lg py-5"
            >
              Join BodyLab Now
            </button>
            <p className="text-[#444444] text-xs text-center mt-4 uppercase tracking-[0.2em]">
              No Contracts · No Hidden Fees
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
