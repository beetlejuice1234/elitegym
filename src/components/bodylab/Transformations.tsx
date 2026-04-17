import { transformations } from '@/data/mockData';

export function Transformations() {
  return (
    <section
      id="transformations"
      className="py-24 bg-black border-t border-[#333333]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-display-section text-white mb-4">
            Client <span className="text-[#DC2626]">Transformations</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl">
            Real people. Real results. No shortcuts.
          </p>
        </div>

        {/* MOBILE: Horizontal Snapping Swipe UI */}
        <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-4">
          {transformations.map((t) => (
            <article
              key={t.id}
              className="snap-center flex-shrink-0 min-w-[85vw] border-2 border-[#333333] bg-black overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={t.image}
                  alt={`${t.name}'s transformation`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                    {t.name}
                  </span>
                </div>
              </div>
              <div className="p-5 border-t-2 border-[#333333]">
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-1">
                  Result
                </p>
                <p className="font-heading text-3xl text-white mb-2">
                  {t.result}
                </p>
                <p className="text-[#DC2626] font-heading text-lg">
                  {t.timeframe}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* MOBILE: Average Gain */}
        <div className="md:hidden mt-8 border-2 border-[#DC2626] bg-black p-6">
          <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-2">Average Gain</p>
          <p className="font-heading text-5xl text-[#DC2626] mb-2">+8.5kg</p>
          <p className="text-white text-sm">Average muscle gain across all clients in first 3 months of structured training at BodyLab.</p>
        </div>

        {/* DESKTOP: Original Brutalist Grid Layout */}
        <div className="hidden md:block">
          {/* ROW 1: Large image with OVERLAPPING text card using negative margin */}
          <div className="relative mb-0">
            {/* Image container - full width on mobile, 8 cols on desktop */}
            <div className="lg:w-8/12 aspect-[4/3] border-2 border-[#333333] overflow-hidden group relative">
              <img
                src={transformations[0].image}
                alt={`${transformations[0].name}'s transformation`}
                className="absolute inset-0 w-full h-full object-cover tile-image"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {transformations[0].name}
                </span>
              </div>
              {/* Slide-up data block */}
              <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-1">
                      Client: {transformations[0].name}
                    </p>
                    <p className="text-white font-heading text-lg">
                      Result: {transformations[0].result}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-1">Timeframe</p>
                    <p className="text-[#DC2626] font-heading text-lg">{transformations[0].timeframe}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* OVERLAPPING CARD - Negative margin pulls it UP into the image */}
            <div className="lg:absolute lg:right-0 lg:bottom-0 lg:w-5/12 mt-4 lg:mt-0 lg:-mb-8 border-2 border-white bg-black p-6 lg:p-8 z-20 relative">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-3">Featured Result</p>
              <p className="font-heading text-4xl lg:text-5xl text-white mb-2">
                {transformations[0].result}
              </p>
              <p className="text-[#DC2626] font-heading text-xl mb-4">
                {transformations[0].name} — {transformations[0].timeframe}
              </p>
              <p className="text-[#9CA3AF] text-sm leading-relaxed">
                Dramatic muscle gain through structured progressive overload training
                and personalized nutrition programming at BodyLab.
              </p>
            </div>
          </div>

          {/* ROW 2: Two images with overlapping result tile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-16 lg:mt-24">
            {/* Left image */}
            <div className="aspect-[3/4] border-2 border-[#333333] overflow-hidden group relative">
              <img
                src={transformations[1].image}
                alt={`${transformations[1].name}'s transformation`}
                className="absolute inset-0 w-full h-full object-cover tile-image"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {transformations[1].name}
                </span>
              </div>
              <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                <p className="text-white font-heading text-lg">Result: {transformations[1].result}</p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[1].timeframe}</p>
              </div>
            </div>

            {/* Right side: Image + overlapping tile */}
            <div className="relative">
              <div className="aspect-[3/4] border-2 border-[#333333] border-l-0 border-t-2 lg:border-t-0 overflow-hidden group relative">
                <img
                  src={transformations[2].image}
                  alt={`${transformations[2].name}'s transformation`}
                  className="absolute inset-0 w-full h-full object-cover tile-image"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                    {transformations[2].name}
                  </span>
                </div>
                <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                  <p className="text-white font-heading text-lg">Result: {transformations[2].result}</p>
                  <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[2].timeframe}</p>
                </div>
              </div>

              {/* OVERLAPPING TILE - pulls up over the bottom of the image */}
              <div className="absolute -bottom-6 -left-4 right-8 border-2 border-[#DC2626] bg-black p-5 z-20">
                <p className="text-[#DC2626] font-heading text-3xl">{transformations[2].result}</p>
                <p className="text-white text-sm font-semibold">{transformations[2].name}</p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[2].timeframe}</p>
              </div>
            </div>
          </div>

          {/* ROW 3: Wide image + overlapping training method card */}
          <div className="relative mt-20 lg:mt-28">
            <div className="lg:w-7/12 aspect-[16/9] border-2 border-[#333333] overflow-hidden group relative">
              <img
                src={transformations[3].image}
                alt={`${transformations[3].name}'s transformation`}
                className="absolute inset-0 w-full h-full object-cover tile-image"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {transformations[3].name}
                </span>
              </div>
              <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                <p className="text-white font-heading text-lg">Result: {transformations[3].result}</p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[3].timeframe}</p>
              </div>
            </div>

            {/* OVERLAPPING CARD - negative margin top + absolute on desktop */}
            <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-5/12 mt-4 lg:mt-0 border-2 border-white bg-black p-6 z-20 relative">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-3">Training Method</p>
              <p className="font-heading text-2xl text-white mb-3">
                Progressive Overload
              </p>
              <p className="text-[#9CA3AF] text-sm leading-relaxed">
                Our signature approach combining compound lifts, periodized training blocks,
                and evidence-based nutrition protocols. Every rep is tracked. Every session builds
                on the last. Results: {transformations[3].result} in {transformations[3].timeframe}.
              </p>
            </div>
          </div>

          {/* ROW 4: Two portraits with overlapping average gain badge */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-16 lg:mt-24 relative">
            <div className="aspect-[3/4] border-2 border-[#333333] overflow-hidden group relative">
              <img
                src={transformations[4].image}
                alt={`${transformations[4].name}'s transformation`}
                className="absolute inset-0 w-full h-full object-cover tile-image"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {transformations[4].name}
                </span>
              </div>
              <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                <p className="text-white font-heading text-lg">Result: {transformations[4].result}</p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[4].timeframe}</p>
              </div>
            </div>

            <div className="aspect-[3/4] border-2 border-[#333333] border-l-0 border-t-2 lg:border-t-0 overflow-hidden group relative">
              <img
                src={transformations[5].image}
                alt={`${transformations[5].name}'s transformation`}
                className="absolute inset-0 w-full h-full object-cover tile-image"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-[#DC2626] text-black text-xs font-bold uppercase tracking-wider">
                  {transformations[5].name}
                </span>
              </div>
              <div className="data-block absolute bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-[#333333] z-10">
                <p className="text-white font-heading text-lg">Result: {transformations[5].result}</p>
                <p className="text-[#9CA3AF] text-xs uppercase tracking-wider">{transformations[5].timeframe}</p>
              </div>
            </div>

            {/* OVERLAPPING AVERAGE GAIN - centered between images, overlapping both */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-[#DC2626] bg-black p-6 z-30 w-64">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-2">Average Gain</p>
              <p className="font-heading text-5xl text-[#DC2626] mb-2">+8.5kg</p>
              <p className="text-white text-sm">Average muscle gain across all clients in first 3 months.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
