import { useState, useRef } from 'react';
import { transformations } from '@/data/mockData';

export function Transformations() {
  const heroTrans = transformations[0];
  const secondaryTrans = transformations[1];
  const tertiaryTrans = transformations[2];
  const remainingTrans = transformations.slice(3);

  // Mobile card state
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = transformations.length;

  const goTo = (idx: number) => {
    setActiveIndex(Math.max(0, Math.min(idx, total - 1)));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (dragStart === null) return;
    const delta = e.changedTouches[0].clientX - dragStart;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    }
    setDragStart(null);
  };

  return (
    <section
      id="transformations"
      className="py-24 bg-black border-t border-[#333333]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <p className="text-[#DC2626] text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Member Results
          </p>
          <h2 className="text-display-section text-white mb-4">
            Client <span className="text-[#DC2626]">Transformations</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl">
            Real people. Real results. No shortcuts.
          </p>
        </div>

        {/* DESKTOP: Brutalist Bento Grid (lg+) */}
        <div className="hidden lg:grid grid-cols-12 gap-0 grid-rows-[400px_auto_auto]">
          {/* Cell 1: Hero Image — cols 1-7, rows 1-2 */}
          <div className="col-span-7 row-span-2 border border-[#333333] overflow-hidden relative group">
            <img
              src={heroTrans.image}
              alt={`${heroTrans.name}'s transformation`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-none"
            />
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                {heroTrans.name}
              </span>
            </div>
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-none flex items-end p-6">
              <div>
                <p className="font-heading text-3xl text-white">{heroTrans.result}</p>
                <p className="text-[#DC2626] text-sm uppercase tracking-wider mt-1">{heroTrans.timeframe}</p>
              </div>
            </div>
          </div>

          {/* Cell 3: Secondary Image */}
          <div className="col-span-5 col-start-8 row-start-1 border border-[#333333] overflow-hidden h-[400px] relative group">
            <img
              src={secondaryTrans.image}
              alt={`${secondaryTrans.name}'s transformation`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-none"
            />
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                {secondaryTrans.name}
              </span>
            </div>
          </div>

          {/* Cell 2: Overlap Data Block */}
          <div className="col-span-4 col-start-6 row-start-2 z-20 bg-black border-2 border-[#DC2626] p-6 mt-[-4rem] relative">
            <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-3">
              Featured Result
            </p>
            <p className="font-heading text-4xl text-white mb-2">
              {heroTrans.result}
            </p>
            <p className="text-[#DC2626] font-heading text-xl mb-4">
              {heroTrans.name} — {heroTrans.timeframe}
            </p>
            <p className="text-[#9CA3AF] text-sm leading-relaxed">
              Dramatic muscle gain through structured progressive overload training
              and personalized nutrition programming at BodyLab.
            </p>
          </div>

          {/* Cell 4: Tertiary Image */}
          <div className="col-span-5 row-start-3 border border-[#333333] overflow-hidden relative aspect-[4/3] group">
            <img
              src={tertiaryTrans.image}
              alt={`${tertiaryTrans.name}'s transformation`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-none"
            />
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                {tertiaryTrans.name}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-black border-t border-[#333333] z-10">
              <p className="text-white font-heading text-lg">
                Result: {tertiaryTrans.result}
              </p>
              <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">
                {tertiaryTrans.timeframe}
              </p>
            </div>
          </div>
        </div>

        {/* DESKTOP: Secondary row */}
        <div className="hidden lg:grid grid-cols-3 gap-0">
          {remainingTrans.map((t) => (
            <div
              key={t.id}
              className="border border-[#333333] overflow-hidden relative aspect-[3/4] group"
            >
              <img
                src={t.image}
                alt={`${t.name}'s transformation`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-none"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {t.name}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-black border-t border-[#333333] z-10">
                <p className="text-white font-heading text-lg">
                  Result: {t.result}
                </p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">
                  {t.timeframe}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ─────────────────────────────────────────────────
            MOBILE: Stacked Focus Cards with swipe + pagination
        ───────────────────────────────────────────────── */}
        <div className="lg:hidden">
          {/* Card stage */}
          <div
            ref={containerRef}
            className="relative"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: 'pan-y' }}
          >
            {/* Stacked card effect: show current + peek of surrounding */}
            <div className="relative select-none" style={{ height: 'calc(85vw * 1.25)' }}>
              {transformations.map((t, i) => {
                const offset = i - activeIndex;
                const isActive = offset === 0;
                const isNext = offset === 1;
                const isPrev = offset === -1;
                const isVisible = Math.abs(offset) <= 1;

                if (!isVisible) return null;

                return (
                  <div
                    key={t.id}
                    className="absolute inset-0 border-2 overflow-hidden"
                    style={{
                      borderColor: isActive ? '#DC2626' : '#222222',
                      zIndex: isActive ? 10 : 5,
                      transform: isActive
                        ? 'scale(1) translateX(0)'
                        : isNext
                        ? 'scale(0.92) translateX(28px)'
                        : 'scale(0.92) translateX(-28px)',
                      opacity: isActive ? 1 : 0.4,
                      transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease, border-color 0.2s',
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                  >
                    {/* Image taking full card height */}
                    <img
                      src={t.image}
                      alt={`${t.name}'s transformation`}
                      className="w-full h-full object-cover"
                      style={{ filter: 'grayscale(30%)' }}
                    />

                    {/* Top badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                        {t.name}
                      </span>
                    </div>

                    {/* Counter top-right */}
                    <div className="absolute top-3 right-3 z-10 bg-black/70 px-2 py-1">
                      <span className="font-mono text-xs text-white">
                        {String(i + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Bottom data strip */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/90 border-t-2 border-[#DC2626] p-4">
                      <p className="font-heading text-2xl text-white uppercase leading-tight">
                        {t.result.replace('→', '→')}
                      </p>
                      <p className="text-[#DC2626] text-xs uppercase tracking-[0.2em] mt-1">
                        {t.timeframe}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Swipe hint */}
            <p className="text-center text-[#444444] text-[10px] uppercase tracking-[0.2em] mt-3">
              Swipe to see more results
            </p>
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center gap-2 mt-5">
            {transformations.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="transition-none"
                style={{
                  width: i === activeIndex ? '20px' : '6px',
                  height: '6px',
                  background: i === activeIndex ? '#DC2626' : '#333333',
                }}
                aria-label={`Go to transformation ${i + 1}`}
              />
            ))}
          </div>

          {/* Prev/Next arrows */}
          <div className="flex justify-between mt-4 gap-3">
            <button
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="flex-1 py-3 border border-[#333333] text-white font-heading uppercase text-sm tracking-wider disabled:opacity-30 disabled:cursor-not-allowed hover:border-white transition-none"
            >
              ← Prev
            </button>
            <button
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === total - 1}
              className="flex-1 py-3 border border-[#DC2626] bg-[#DC2626]/10 text-white font-heading uppercase text-sm tracking-wider disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#DC2626]/20 transition-none"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
