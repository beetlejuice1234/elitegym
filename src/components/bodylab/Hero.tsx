export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-end pb-16 sm:pb-24 pt-16"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-brutalist.jpg"
          alt="Heavy lifting at BodyLab"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* H1 */}
          <h1 className="text-display-hero text-white mb-6">
            Real Work.<br />
            <span className="text-[#DC2626]">Real Results.</span>
          </h1>

          {/* Sub-header */}
          <p className="text-[#D1D5DB] text-lg sm:text-xl max-w-xl mb-10 font-body">
            No gimmicks. Just heavy iron, expert programming, and proven transformations in Balagolla.
          </p>

          {/* CTAs with Mechanical Press */}
          <div className="flex flex-col sm:flex-row gap-4">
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
        </div>
      </div>
    </section>
  );
}
