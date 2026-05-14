import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: string;
  service: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Kasun',
    city: 'Kundasale',
    rating: 5,
    quote: 'Great Service 💪🏻 The best equipment in the area.',
    service: 'Monthly Membership',
  },
  {
    id: '2',
    name: 'Dinesh',
    city: 'Tennekumbura',
    rating: 5,
    quote: 'Perfect atmosphere for serious lifting.',
    service: 'Annual Plan',
  },
  {
    id: '3',
    name: 'Amali',
    city: 'Kandy',
    rating: 5,
    quote: 'Trainers are super helpful and the place is always clean.',
    service: 'Personal Training',
  },
  {
    id: '4',
    name: 'Nuwan',
    city: 'Kandy',
    rating: 5,
    quote: 'Worth the drive. Best leg machines I\'ve used.',
    service: 'Drop-In Pass',
  },
  {
    id: '5',
    name: 'Chamara',
    city: 'Kundasale',
    rating: 5,
    quote: 'Love the morning hours. Let\'s me train before work.',
    service: 'Monthly Membership',
  },
  {
    id: '6',
    name: 'Senuri',
    city: 'Tennekumbura',
    rating: 5,
    quote: 'Great community feel. I never feel intimidated.',
    service: 'Quarterly Plan',
  },
  {
    id: '7',
    name: 'Ruwan',
    city: 'Kandy',
    rating: 5,
    quote: 'Diet plan got me completely shredded.',
    service: 'Diet Plan Consultation',
  },
  {
    id: '8',
    name: 'Lahiru',
    city: 'Kundasale',
    rating: 5,
    quote: 'Solid vibe, good music, heavy weights.',
    service: 'Monthly Membership',
  },
  {
    id: '9',
    name: 'Tharindu',
    city: 'Tennekumbura',
    rating: 5,
    quote: 'Affordable and top tier. Couldn\'t ask for more.',
    service: 'Annual Plan',
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div
      className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
      style={{
        boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px',
      }}
    >
      {/* Quote Icon */}
      <div className="mb-4">
        <Quote className="w-8 h-8 text-brand-blue/50" />
      </div>

      {/* Quote Text */}
      <p className="text-white/90 text-lg leading-relaxed mb-6 font-medium">
        "{testimonial.quote}"
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-brand-lime fill-brand-lime" />
        ))}
      </div>

      {/* Author Info */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-heading text-white font-bold">{testimonial.name}</h4>
          <p className="text-white/50 text-sm">{testimonial.city}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-brand-blue/20 text-brand-blue text-xs font-medium">
          {testimonial.service}
        </span>
      </div>
    </div>
  );
}

function TestimonialsColumn({
  testimonials,
  direction,
}: {
  testimonials: Testimonial[];
  direction: 'up' | 'down';
}) {
  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="testimonials-column relative h-[600px] overflow-hidden">
      {/* Gradient Masks */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-brand-charcoal to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-charcoal to-transparent z-10 pointer-events-none" />

      {/* Scrolling Content */}
      <div
        className={`flex flex-col gap-4 ${
          direction === 'down' ? 'animate-scroll-down' : 'animate-scroll-up'
        }`}
      >
        {duplicatedTestimonials.map((testimonial, index) => (
          <TestimonialCard
            key={`${testimonial.id}-${index}`}
            testimonial={testimonial}
          />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();

  // Split testimonials into 3 columns
  const column1 = testimonials.filter((_, i) => i % 3 === 0);
  const column2 = testimonials.filter((_, i) => i % 3 === 1);
  const column3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 bg-brand-charcoal overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '60px 60px',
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
            Member Stories
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            What Our <span className="text-brand-blue">Community</span> Says
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Real stories from real members who have transformed their lives at Elite Gym.
          </p>
        </div>

        {/* Testimonials Grid - 3 Columns */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <TestimonialsColumn testimonials={column1} direction="down" />
          <TestimonialsColumn testimonials={column2} direction="up" />
          <TestimonialsColumn testimonials={column3} direction="down" />
        </div>

        {/* Stats */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {[
            { value: '500+', label: 'Happy Members' },
            { value: '5.0', label: 'Google Rating' },
            { value: '3+', label: 'Years of Service' },
            { value: '100%', label: 'Satisfaction' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-3xl bg-white/5 border border-white/10"
              style={{ transitionDelay: `${(index + 5) * 80}ms` }}
            >
              <div className="font-heading text-3xl md:text-4xl font-bold text-brand-lime mb-2">
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
