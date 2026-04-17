import { Star, Clock, Dumbbell, Shield } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const badges = [
  {
    icon: Star,
    title: '5-Star Rated',
    description: 'Universally praised by our local community.',
    color: 'from-yellow-500/20 to-orange-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon: Clock,
    title: 'Open 7 Days',
    description: 'Flexible hours from 6 AM on weekdays.',
    color: 'from-brand-blue/20 to-cyan-500/20',
    iconColor: 'text-brand-lime',
  },
  {
    icon: Dumbbell,
    title: 'Premium Gear',
    description: 'Top-of-the-line equipment for all goals.',
    color: 'from-brand-lime/20 to-green-500/20',
    iconColor: 'text-brand-lime',
  },
  {
    icon: Shield,
    title: 'Expert Staff',
    description: 'Professional guidance to keep you safe and on track.',
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
  },
];

export function TrustBadges() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="trust-badges"
      ref={ref}
      className="relative py-20 bg-brand-charcoal"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className={`group relative p-6 rounded-3xl bg-gradient-to-br ${badge.color} border border-white/10 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:border-white/20 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
              style={{
                transitionDelay: `${index * 80}ms`,
                boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px',
              }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <badge.icon className={`w-7 h-7 ${badge.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                {badge.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {badge.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
