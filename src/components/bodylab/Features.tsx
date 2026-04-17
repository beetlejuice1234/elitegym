import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Zap, Heart, TrendingUp, MapPin } from 'lucide-react';

const featureCards = [
  {
    icon: Zap,
    title: 'Unrivaled Free Weights',
    description: 'Fully stocked racks and benches for serious lifters.',
    image: '/strength-zone.jpg',
  },
  {
    icon: TrendingUp,
    title: 'Endurance Zone',
    description: 'Modern treadmills and ellipticals for cardio enthusiasts.',
    image: '/cardio-zone.jpg',
  },
  {
    icon: Heart,
    title: 'Community Driven',
    description: 'A supportive environment for all fitness levels.',
    image: '/community.jpg',
  },
];

export function Features() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();
  const { ref: bentoRef, isVisible: bentoVisible } = useScrollAnimation<HTMLDivElement>();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 bg-brand-charcoal overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-brand-lime mb-4">
            Why Choose BodyLab
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Built for <span className="text-brand-blue">Results</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            State-of-the-art facilities designed to help you achieve your fitness goals,
            whatever they may be.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={bentoRef}
          className={`grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12 transition-all duration-700 ${
            bentoVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Large Feature Block - Facility Exterior */}
          <div className="lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden group min-h-[400px] lg:min-h-[600px]">
            <img
              src="/facility-exterior.jpg"
              alt="BodyLab Facility Exterior"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent" />
            
            {/* Overlay Card */}
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-brand-lime" />
                <span className="text-sm text-white/70">No.09, Digana Road, Balagolla</span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Locally Owned, Globally Equipped
              </h3>
              <p className="text-white/60 text-sm">
                Discover the BodyLab difference. Premium equipment meets local community spirit.
              </p>
            </div>
          </div>

          {/* Smaller Feature Blocks */}
          {featureCards.map((card, index) => (
            <div
              key={card.title}
              className={`relative rounded-3xl overflow-hidden group min-h-[280px] ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
              style={{
                transitionDelay: `${(index + 1) * 100}ms`,
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/60 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/80 backdrop-blur-sm flex items-center justify-center">
                    <card.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="text-white/70 text-sm">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards Grid */}
        <div
          ref={cardsRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-700 ${
            cardsVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          {[
            {
              title: 'Expert Trainers',
              description: 'Certified professionals dedicated to your success.',
              stat: '10+',
              statLabel: 'Expert Trainers',
            },
            {
              title: 'Modern Equipment',
              description: 'Latest machines and free weights for every workout.',
              stat: '50+',
              statLabel: 'Equipment Pieces',
            },
            {
              title: 'Flexible Hours',
              description: 'Open early mornings to late evenings, 7 days a week.',
              stat: '16',
              statLabel: 'Hours Daily',
            },
            {
              title: 'Community Events',
              description: 'Regular challenges and group activities.',
              stat: 'Monthly',
              statLabel: 'Events',
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="group p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              style={{
                transitionDelay: `${index * 80}ms`,
                boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px',
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-brand-lime transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-white/60 text-sm">{item.description}</p>
                </div>
                <div className="text-right">
                  <div className="font-heading text-3xl font-bold text-brand-blue">
                    {item.stat}
                  </div>
                  <div className="text-xs text-white/50">{item.statLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
