import { useState } from 'react';

const navLinks = [
  { label: 'Transformations', href: '#transformations' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'auto' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('#hero')}
              className="flex flex-col items-start"
            >
              <span className="font-heading text-2xl tracking-tight text-white leading-none">
                BODYLAB
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#9CA3AF] uppercase">
                Fitness Network
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-[#D1D5DB] hover:text-white transition-none uppercase tracking-wider"
                >
                  {link.label}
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
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <span className="w-6 h-0.5 bg-white block" />
              <span className="w-6 h-0.5 bg-white block" />
              <span className="w-6 h-0.5 bg-white block" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Takeover */}
      <div
        className={`fixed inset-0 z-[100] bg-black ${
          isMobileMenuOpen ? 'block' : 'hidden'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Close Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2"
              aria-label="Close menu"
            >
              <span className="block w-6 h-0.5 bg-white rotate-45 translate-y-0.5" />
              <span className="block w-6 h-0.5 bg-white -rotate-45 -translate-y-0" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col gap-6 mt-12">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="font-heading text-4xl text-white uppercase tracking-tight text-left hover:text-[#DC2626] transition-none"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('#join')}
              className="btn-mechanical-primary mt-6 w-full justify-center text-lg"
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
