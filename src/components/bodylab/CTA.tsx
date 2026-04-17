import { contactInfo } from '@/data/mockData';

export function CTA() {
  return (
    <section
      id="join"
      className="py-24 bg-[#111111] border-t border-[#333333]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 12-Column Overlapping Grid */}
        <div 
          className="grid border-2 border-[#333333] bg-black"
          style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
        >
          {/* Left Content - cols 1-7 */}
          <div className="col-span-12 lg:col-span-7 p-8 sm:p-12 lg:p-16">
            <h2 className="text-display-section text-white mb-6">
              Ready to <span className="text-[#DC2626]">Start?</span>
            </h2>
            <p className="text-[#9CA3AF] text-lg mb-8 max-w-lg">
              No contracts. No hidden fees. Just results. Walk in today or call us
              to get started on your transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${contactInfo.phone1.replace(/\s/g, '')}`}
                className="btn-mechanical-primary"
              >
                Call {contactInfo.phone1}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=BodyLab+Fitness+Network+Balagolla`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mechanical"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right - Facility Image cols 6-12 with overlap */}
          <div 
            className="col-span-12 lg:col-span-6 lg:col-start-7 relative aspect-video lg:aspect-auto border-t-2 lg:border-t-0 lg:border-l-2 border-[#333333]"
          >
            <img
              src="/facility.jpg"
              alt="BodyLab Facility"
              className="absolute inset-0 w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-black/40" />
            {/* Status overlay tile */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="border-2 border-[#DC2626] bg-black p-4">
                <p className="text-[#DC2626] font-heading text-lg uppercase">
                  Open Now
                </p>
                <p className="text-[#D1D5DB] text-sm">
                  {contactInfo.hours} • Mon - Sun
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
