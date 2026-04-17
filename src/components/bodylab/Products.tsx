import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ShoppingCart, Check, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  badge: string;
  badgeColor: string;
}

const categories = ['All', 'Memberships', 'Coaching', 'Nutrition', 'Extras'];

const products: Product[] = [
  {
    id: '1',
    name: 'Drop-In Pass',
    description: '1-Day Access',
    price: 'රු1,000',
    category: 'Memberships',
    badge: 'Try Us',
    badgeColor: 'bg-brand-blue',
  },
  {
    id: '2',
    name: 'Monthly Membership',
    description: 'Unlimited Access',
    price: 'රු5,000',
    category: 'Memberships',
    badge: 'Popular',
    badgeColor: 'bg-brand-lime text-black',
  },
  {
    id: '3',
    name: 'Quarterly Plan',
    description: '3 Months Unlimited',
    price: 'රු13,500',
    category: 'Memberships',
    badge: 'Save 10%',
    badgeColor: 'bg-purple-500',
  },
  {
    id: '4',
    name: 'Annual Plan',
    description: '12 Months Unlimited',
    price: 'රු50,000',
    category: 'Memberships',
    badge: 'Best Value',
    badgeColor: 'bg-orange-500',
  },
  {
    id: '5',
    name: 'Personal Training',
    description: '1-on-1 Coaching (1 Session)',
    price: 'රු2,500',
    category: 'Coaching',
    badge: 'Focused',
    badgeColor: 'bg-cyan-500',
  },
  {
    id: '6',
    name: 'PT Pack',
    description: 'Goal-Oriented Coaching (10 Sessions)',
    price: 'රු22,000',
    category: 'Coaching',
    badge: 'Results',
    badgeColor: 'bg-green-500',
  },
  {
    id: '7',
    name: 'Diet Plan Consultation',
    description: 'Custom Nutrition',
    price: 'රු3,000',
    category: 'Nutrition',
    badge: 'Essential',
    badgeColor: 'bg-pink-500',
  },
  {
    id: '8',
    name: 'Protein Shakes',
    description: 'In-house Supplement Bar (Post-Workout)',
    price: 'රු800',
    category: 'Extras',
    badge: 'Fuel',
    badgeColor: 'bg-yellow-500 text-black',
  },
];

export function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAnimating, setIsAnimating] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation<HTMLElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation<HTMLDivElement>();

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveCategory(category);
      setIsAnimating(false);
    }, 300);
  };

  const addToCart = (productId: string) => {
    if (!cart.includes(productId)) {
      setCart([...cart, productId]);
    }
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-24 bg-brand-charcoal overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-brand-lime mb-4">
            Memberships & Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Choose Your <span className="text-brand-blue">Plan</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Flexible membership options designed to fit your lifestyle and fitness goals.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex justify-center mb-12 transition-all duration-700 ${
            sectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/5 border border-white/10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'text-black'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {activeCategory === category && (
                  <span
                    className="absolute inset-0 rounded-full bg-brand-lime transition-all duration-300"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cart Indicator */}
        {cart.length > 0 && (
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-brand-blue/20 border border-brand-blue/30">
              <ShoppingCart className="w-5 h-5 text-brand-lime" />
              <span className="text-white text-sm">
                {cart.length} item{cart.length > 1 ? 's' : ''} selected
              </span>
              <button className="flex items-center gap-1 text-brand-lime text-sm font-medium hover:underline">
                View Cart <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${
            gridVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-white/20 ${
                isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
              style={{
                transitionDelay: `${index * 80}ms`,
                boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px',
              }}
            >
              {/* Badge */}
              <div
                className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-semibold ${product.badgeColor}`}
              >
                {product.badge}
              </div>

              {/* Add to Cart Button (Hover) */}
              <button
                onClick={() => addToCart(product.id)}
                className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  cart.includes(product.id)
                    ? 'bg-brand-lime text-black'
                    : 'bg-white/10 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-brand-lime hover:text-black'
                }`}
                aria-label="Add to cart"
              >
                {cart.includes(product.id) ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <ShoppingCart className="w-5 h-5" />
                )}
              </button>

              {/* Content */}
              <div className="p-6 pt-16">
                <span className="text-xs text-white/50 uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-white mt-2 mb-1 group-hover:text-brand-lime transition-colors">
                  {product.name}
                </h3>
                <p className="text-white/60 text-sm mb-4">{product.description}</p>
                
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs text-white/40">Starting from</span>
                    <div className="font-heading text-2xl font-bold text-brand-blue">
                      {product.price}
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-brand-blue transition-colors duration-300"
                  >
                    {cart.includes(product.id) ? 'Added' : 'Select'}
                  </button>
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue via-brand-lime to-brand-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 ${
            gridVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <p className="text-white/60 mb-4">
            Not sure which plan is right for you?
          </p>
          <a
            href="tel:+94765413236"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            <span>Call Us for Guidance</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
