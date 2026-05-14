import { equipment } from '@/data/mockData';

export function Facility() {
  return (
    <section
      id="equipment"
      className="relative py-24 bg-[#111111] border-t border-[#333333] overflow-hidden"
    >
      {/* Hollow Typography Watermark - GRIND */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <span
          className="font-heading text-[20vw] md:text-[18vw] uppercase tracking-tighter whitespace-nowrap"
          style={{
            WebkitTextStroke: '1px #333333',
            color: 'transparent',
          }}
        >
          GRIND
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-display-section text-white mb-4">
            Facility & <span className="text-[#DC2626]">Equipment</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl">
            Wide range of machines and free weights. Everything you need, nothing you don't.
          </p>
        </div>

        {/* Facility Image + Overlapping Stats - Absolute positioning */}
        <div className="relative mb-0">
          {/* Large facility image */}
          <div className="lg:w-9/12 aspect-[16/9] border-2 border-[#333333] overflow-hidden">
            <img
              src="/facility.jpg"
              alt="Elite Gym Facility"
              className="w-full h-full object-cover tile-image"
            />
          </div>

          {/* OVERLAPPING stats card - absolute positioned over image corner */}
          <div className="lg:absolute lg:right-0 lg:bottom-0 lg:w-5/12 mt-4 lg:mt-0 lg:-mb-6 border-2 border-white bg-black p-6 lg:p-8 z-20 relative">
            <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-4">Facility Specs</p>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-[#333333] pb-3">
                <span className="text-[#9CA3AF] text-sm uppercase tracking-wider">Floor Space</span>
                <span className="font-heading text-2xl text-[#DC2626]">3000+ sq ft</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-[#333333] pb-3">
                <span className="text-[#9CA3AF] text-sm uppercase tracking-wider">Equipment</span>
                <span className="font-heading text-2xl text-[#DC2626]">50+ Pieces</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-[#333333] pb-3">
                <span className="text-[#9CA3AF] text-sm uppercase tracking-wider">Access</span>
                <span className="font-heading text-2xl text-[#DC2626]">24/7</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-[#9CA3AF] text-sm uppercase tracking-wider">Trainers</span>
                <span className="font-heading text-2xl text-[#DC2626]">10+ Experts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Equipment Roster - Desktop: 12 Column Grid */}
        <div
          className="hidden md:grid gap-0"
          style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
        >
          {equipment.map((cat, index) => (
            <div
              key={cat.category}
              className={`col-span-12 md:col-span-6 lg:col-span-4 border border-[#333333] bg-black ${
                index > 0 ? 'md:border-l-0' : ''
              } ${index > 2 ? 'lg:border-l-0' : ''}`}
            >
              <div className="p-4 border-b border-[#333333] bg-[#111111]">
                <h3 className="font-heading text-xl text-[#DC2626] uppercase tracking-tight">
                  {cat.category}
                </h3>
              </div>
              <ul className="divide-y divide-[#333333]">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="px-4 py-3 text-[#D1D5DB] text-sm hover:text-white hover:bg-[#111111] transition-none"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Equipment Roster - Mobile: Progressive Disclosure with details/summary */}
        <div className="md:hidden space-y-0 border border-[#333333]">
          {equipment.map((cat, idx) => (
            <details
              key={cat.category}
              className="group border-b border-[#333333] last:border-b-0 bg-black"
            >
              <summary className="flex items-center justify-between p-4 bg-[#0d0d0d] cursor-pointer list-none select-none hover:bg-[#111111]">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-5 h-5 bg-[#DC2626] text-black text-[10px] font-bold flex items-center justify-center shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-heading text-lg text-white uppercase tracking-tight">
                    {cat.category}
                  </h3>
                </div>
                <span className="text-[#DC2626] text-xl leading-none font-bold transition-transform duration-200 group-open:rotate-45 inline-block">
                  +
                </span>
              </summary>
              <ul className="divide-y divide-[#1a1a1a]">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="px-4 py-3 text-[#9CA3AF] text-sm flex items-center gap-2"
                  >
                    <span className="text-[#DC2626] text-xs">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        {/* Overlapping CTA tile */}
        <div
          className="grid mt-[-2px]"
          style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
        >
          <div
            className="col-span-12 lg:col-span-6 lg:col-start-4 border-2 border-[#DC2626] bg-black p-6 text-center"
            style={{ zIndex: 10 }}
          >
            <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-2">Not sure what you need?</p>
            <p className="font-heading text-2xl text-white mb-4">
              Walk in. We'll show you around.
            </p>
            <a
              href="tel:0771983017"
              className="btn-mechanical-primary inline-flex"
            >
              Call 077 198 3017
            </a>
          </div>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="mt-24 border-y border-[#333333] py-4 bg-black overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="inline-block">
              <span className="font-heading text-2xl text-white mx-4">
                Cardio Training
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
              <span className="font-heading text-2xl text-white mx-4">
                Crossfit
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
              <span className="font-heading text-2xl text-white mx-4">
                Bodybuilding
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
              <span className="font-heading text-2xl text-white mx-4">
                Strength &amp; Conditioning
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
              <span className="font-heading text-2xl text-white mx-4">
                Diet Plans
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
              <span className="font-heading text-2xl text-white mx-4">
                Injury Rehab
              </span>
              <span className="text-[#DC2626] mx-2">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
