import { useState } from 'react';
import { reviews } from '@/data/mockData';
import { Star } from 'lucide-react';

export function Reviews() {
  const [activeReview, setActiveReview] = useState(0);

  const goTo = (i: number) => setActiveReview(Math.max(0, Math.min(i, reviews.length - 1)));

  return (
    <section
      id="reviews"
      className="relative py-24 bg-black border-t border-[#333333] overflow-hidden"
    >
      {/* Hollow Typography Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <span
          className="font-heading text-[16vw] md:text-[14vw] uppercase tracking-tighter whitespace-nowrap"
          style={{
            WebkitTextStroke: '1px #1a1a1a',
            color: 'transparent',
          }}
        >
          DISCIPLINE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[#DC2626] text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Community Voice
            </p>
            <h2 className="text-display-section text-white mb-4">
              Google <span className="text-[#DC2626]">Reviews</span>
            </h2>
            <p className="text-[#9CA3AF] text-lg">
              What our members say about us.
            </p>
          </div>

          {/* 5.0 Rating Display */}
          <div className="flex items-center gap-4 border-2 border-white bg-black p-4 self-start md:self-auto">
            <div className="font-heading text-5xl text-white">5.0</div>
            <div>
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
                ))}
              </div>
              <p className="text-[#9CA3AF] text-sm">Based on Google Reviews</p>
            </div>
          </div>
        </div>

        {/* DESKTOP: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="border-2 border-[#222222] bg-[#0A0A0A] p-6 hover:border-[#DC2626] transition-none group"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#DC2626] fill-[#DC2626]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-[#D1D5DB] text-base mb-6 leading-relaxed">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="border-t border-[#222222] pt-4 group-hover:border-[#333333] transition-none">
                <p className="text-white font-semibold">{review.name}</p>
                <p className="text-[#9CA3AF] text-sm">Verified Member</p>
              </div>
            </article>
          ))}
        </div>

        {/* ─────────────────────────────────────────────────
            MOBILE: Full-width focus card + pagination
        ───────────────────────────────────────────────── */}
        <div className="md:hidden">
          {/* Active Review Card — large focus style */}
          <div className="relative border-2 border-[#DC2626] bg-[#0A0A0A] p-6 mb-4">
            {/* Large quote mark */}
            <div
              className="absolute top-4 right-4 font-heading text-7xl text-[#1a1a1a] leading-none select-none"
              aria-hidden="true"
            >
              "
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-5">
              {[...Array(reviews[activeReview].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
              ))}
            </div>

            {/* Text */}
            <p className="text-white text-lg leading-relaxed mb-6 relative z-10">
              "{reviews[activeReview].text}"
            </p>

            {/* Author */}
            <div className="border-t border-[#222222] pt-4 flex items-center justify-between">
              <div>
                <p className="text-white font-bold uppercase tracking-wider text-sm">
                  {reviews[activeReview].name}
                </p>
                <p className="text-[#555555] text-xs uppercase tracking-[0.2em] mt-0.5">
                  Verified Member
                </p>
              </div>
              <span className="font-mono text-xs text-[#444444]">
                {String(activeReview + 1).padStart(2, '0')}/{String(reviews.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Thumbnails row — mini preview chips */}
          <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
            {reviews.map((r, i) => (
              <button
                key={r.id}
                onClick={() => goTo(i)}
                className="shrink-0 px-3 py-2 border text-xs uppercase tracking-wider font-bold transition-none"
                style={{
                  borderColor: i === activeReview ? '#DC2626' : '#222222',
                  background: i === activeReview ? '#DC2626' : 'transparent',
                  color: i === activeReview ? '#000' : '#666666',
                }}
              >
                {r.name.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Prev/Next */}
          <div className="flex gap-3">
            <button
              onClick={() => goTo(activeReview - 1)}
              disabled={activeReview === 0}
              className="flex-1 py-3 border border-[#333333] text-white font-heading uppercase text-sm tracking-wider disabled:opacity-25 transition-none"
            >
              ← Prev
            </button>
            <button
              onClick={() => goTo(activeReview + 1)}
              disabled={activeReview === reviews.length - 1}
              className="flex-1 py-3 border border-[#DC2626] bg-[#DC2626]/10 text-white font-heading uppercase text-sm tracking-wider disabled:opacity-25 transition-none"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
