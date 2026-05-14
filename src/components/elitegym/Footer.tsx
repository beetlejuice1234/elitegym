import { contactInfo } from '@/data/mockData';

export function Footer() {
  return (
    <footer className="bg-black border-t-2 border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1 - Brand */}
          <div>
            <div className="mb-4">
              <span className="font-heading text-3xl text-white block leading-none">
                ELITE GYM
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#9CA3AF] uppercase">
                Kandy
              </span>
            </div>
            <p className="text-[#9CA3AF] text-sm leading-relaxed">
              Where fitness meets community. Cardio, Crossfit, Strength &amp;
              Conditioning, Bodybuilding, Diet plans &amp; more in Kundasale, Kandy.
            </p>
          </div>

          {/* Column 2 - Contact */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 uppercase tracking-tight">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${contactInfo.phone1.replace(/\s/g, '')}`}
                  className="text-[#D1D5DB] text-sm hover:text-[#DC2626] transition-none"
                >
                  {contactInfo.phone1}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Locations */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 uppercase tracking-tight">
              Locations
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-[#DC2626] text-xs font-bold uppercase tracking-wider mb-1">Kundasale</p>
                <p className="text-[#D1D5DB] text-sm mb-2">
                  {contactInfo.address}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ELITE+GYM+Kundasale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#DC2626] text-sm font-semibold hover:text-white transition-none"
                >
                  Get Directions →
                </a>
              </div>
              <div>
                <p className="text-[#DC2626] text-xs font-bold uppercase tracking-wider mb-1">Tennekumbura</p>
                <p className="text-[#D1D5DB] text-sm mb-2">
                  {contactInfo.address2}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ELITE+GYM+Tennekumbura"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#DC2626] text-sm font-semibold hover:text-white transition-none"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>

          {/* Column 4 - Hours & Social */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4 uppercase tracking-tight">
              Hours &amp; Social
            </h4>
            <p className="text-[#D1D5DB] text-sm mb-4">
              {contactInfo.hours}
            </p>
            <div className="space-y-3">
              <a
                href="https://instagram.com/elite_gym_kandy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D1D5DB] text-sm hover:text-[#DC2626] transition-none"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                {contactInfo.instagram}
              </a>
              <a
                href="https://www.facebook.com/elitegymkandy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D1D5DB] text-sm hover:text-[#DC2626] transition-none"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {contactInfo.facebook}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-2 border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-[#9CA3AF] text-sm">
              © {new Date().getFullYear()} Elite Gym Kandy. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[#9CA3AF] text-sm">Privacy Policy</span>
              <span className="text-[#9CA3AF] text-sm">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
