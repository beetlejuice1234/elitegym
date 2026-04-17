import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Mail, ArrowRight, Check, Sparkles } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-brand-blue" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-charcoal" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-lime/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-8">
            <Sparkles className="w-8 h-8 text-brand-lime" />
          </div>

          {/* Headline */}
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Stay Strong, <span className="text-brand-lime">Stay Informed</span>
          </h2>

          {/* Subtext */}
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
            Drop your email for weekly workout tips, local gym updates, and exclusive
            membership offers.
          </p>

          {/* Form */}
          {!isSubmitted ? (
            <form
              onSubmit={handleSubmit}
              className={`max-w-md mx-auto transition-all duration-700 ${
                sectionVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="relative flex items-center">
                <div className="absolute left-4 pointer-events-none">
                  <Mail className="w-5 h-5 text-white/50" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-36 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-brand-lime focus:ring-2 focus:ring-brand-lime/20 transition-all duration-300"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="absolute right-2 px-6 py-2.5 rounded-full bg-brand-lime text-black font-semibold flex items-center gap-2 hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-white/40 text-xs mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          ) : (
            <div
              className={`max-w-md mx-auto p-8 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-700 ${
                sectionVisible
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="w-16 h-16 rounded-full bg-brand-lime flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Welcome to the Family!
              </h3>
              <p className="text-white/70">
                Check your inbox for a special welcome offer.
              </p>
            </div>
          )}

          {/* Benefits */}
          <div
            className={`mt-12 flex flex-wrap justify-center gap-6 transition-all duration-700 ${
              sectionVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            {[
              'Weekly workout tips',
              'Exclusive member offers',
              'Gym event updates',
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2 text-white/70"
              >
                <Check className="w-4 h-4 text-brand-lime" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
