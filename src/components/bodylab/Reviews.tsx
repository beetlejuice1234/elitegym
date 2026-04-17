import { reviews } from '@/data/mockData';
import { Star } from 'lucide-react';

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-24 bg-black border-t border-[#333333] overflow-hidden"
    >
      {/* Hollow Typography Watermark - DISCIPLINE */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <span
          className="font-heading text-[16vw] md:text-[14vw] uppercase tracking-tighter whitespace-nowrap"
          style={{
            WebkitTextStroke: '1px #333333',
            color: 'transparent',
          }}
        >
          DISCIPLINE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-display-section text-white mb-4">
              Google <span className="text-[#DC2626]">Reviews</span>
            </h2>
            <p className="text-[#9CA3AF] text-lg">
              What our members say about us.
            </p>
          </div>

          {/* 5.0 Rating Display */}
          <div className="flex items-center gap-4 border-2 border-white bg-black p-4">
            <div className="font-heading text-5xl text-white">5.0</div>
            <div>
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#DC2626] fill-[#DC2626]"
                  />
                ))}
              </div>
              <p className="text-[#9CA3AF] text-sm">Based on Google Reviews</p>
            </div>
          </div>
        </div>

        {/* Reviews - Horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="snap-center flex-shrink-0 w-[85vw] md:w-auto border-2 border-[#333333] bg-[#111111] p-6 hover:border-white transition-none"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[#DC2626] fill-[#DC2626]"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-[#D1D5DB] text-base mb-6 leading-relaxed">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="border-t border-[#333333] pt-4">
                <p className="text-white font-semibold">{review.name}</p>
                <p className="text-[#9CA3AF] text-sm">Verified Member</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
