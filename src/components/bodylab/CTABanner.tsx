import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Check, User, Heart, ArrowRight } from 'lucide-react';

const valueProps = [
  {
    icon: Check,
    text: 'No hidden joining fees',
  },
  {
    icon: User,
    text: 'Tailored plans for your specific body type',
  },
  {
    icon: Heart,
    text: 'Clean, hygienic, and safe environment',
  },
];

export function CTABanner() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-brand-charcoal overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`relative rounded-3xl overflow-hidden transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="/cta-background.jpg"
              alt="Fitness motivation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/80 to-brand-charcoal/40" />
            <div className="absolute inset-0 bg-brand-blue/20" />
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24">
            <div className="max-w-2xl">
              {/* Headline */}
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
                Ready to <span className="text-brand-lime">Transform</span>?
              </h2>

              {/* Subtext */}
              <p className="text-white/70 text-lg mb-10 max-w-lg">
                Take the first step towards a healthier, stronger you. Join BodyLab today
                and experience the difference.
              </p>

              {/* Value Propositions */}
              <div className="space-y-4 mb-10">
                {valueProps.map((prop, index) => (
                  <div
                    key={prop.text}
                    className={`flex items-center gap-4 transition-all duration-500 ${
                      sectionVisible
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-4'
                    }`}
                    style={{ transitionDelay: `${(index + 2) * 150}ms` }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-lime/20 flex items-center justify-center flex-shrink-0">
                      <prop.icon className="w-5 h-5 text-brand-lime" />
                    </div>
                    <span className="text-white/90">{prop.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div
                className={`flex flex-col sm:flex-row gap-4 transition-all duration-500 ${
                  sectionVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <button
                  onClick={() => scrollToSection('#products')}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-lime text-black font-semibold text-lg hover:scale-105 hover:shadow-[0_0_40px_rgba(57,255,20,0.4)] transition-all duration-300"
                >
                  <span>Get Started Today</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="tel:+94765413236"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <span>Call +94 76 541 3236</span>
                </a>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden lg:block">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 rounded-full border-2 border-brand-lime/20 animate-pulse" />
              <div className="absolute inset-4 rounded-full border-2 border-brand-lime/15" />
              <div className="absolute inset-8 rounded-full border-2 border-brand-lime/10" />
              <div className="absolute inset-12 rounded-full bg-brand-lime/5 flex items-center justify-center">
                <span className="font-heading text-4xl font-bold text-brand-lime">
                  JOIN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
