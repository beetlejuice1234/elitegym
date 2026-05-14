import { useState } from 'react';

/* ─────────────────────────────────────────────────────────────
   DATA — Hardcoded popular times per day
   Each hour 5am–11pm is represented (5 = 18 slots)
   Values 0–100 represent occupancy %.
───────────────────────────────────────────────────────────── */

const HOURS = [
  '5am','6am','7am','8am','9am','10am','11am',
  '12pm','1pm','2pm','3pm','4pm','5pm','6pm','7pm','8pm','9pm','10pm',
];

type DayData = {
  day: string;
  shortDay: string;
  hours: number[];
  peakHour: string;
  peakLabel: string;
  tip: string;
};

const WEEK_DATA: DayData[] = [
  {
    day: 'Monday',
    shortDay: 'MON',
    hours: [20, 55, 80, 60, 35, 25, 20, 15, 20, 30, 60, 85, 100, 95, 75, 55, 35, 20],
    peakHour: '5pm',
    peakLabel: 'Packed',
    tip: 'Monday is chest & back day for the whole gym. Go before 11am or after 8pm.',
  },
  {
    day: 'Tuesday',
    shortDay: 'TUE',
    hours: [15, 40, 65, 50, 30, 20, 15, 15, 18, 25, 50, 75, 90, 85, 65, 45, 25, 15],
    peakHour: '5pm',
    peakLabel: 'Busy',
    tip: 'Leg day rush hits 4–7pm. Squat racks are free at 6am or post-8pm.',
  },
  {
    day: 'Wednesday',
    shortDay: 'WED',
    hours: [15, 35, 55, 45, 28, 20, 18, 15, 15, 25, 45, 65, 75, 70, 55, 40, 25, 12],
    peakHour: '5pm',
    peakLabel: 'Moderate',
    tip: 'Mid-week sweet spot. Afternoons are manageable — arrive by 4pm for best rack access.',
  },
  {
    day: 'Thursday',
    shortDay: 'THU',
    hours: [12, 35, 60, 48, 30, 22, 18, 15, 18, 28, 55, 80, 95, 88, 70, 50, 30, 15],
    peakHour: '5pm',
    peakLabel: 'Busy',
    tip: 'Pre-weekend surge on Thursday evenings. Earlybird sessions 5–7am are nearly empty.',
  },
  {
    day: 'Friday',
    shortDay: 'FRI',
    hours: [15, 45, 70, 55, 35, 22, 18, 12, 15, 20, 40, 65, 80, 70, 50, 30, 18, 10],
    peakHour: '5pm',
    peakLabel: 'Moderate',
    tip: 'People skip Friday legday. Morning rush then it dies down — afternoons surprisingly quiet.',
  },
  {
    day: 'Saturday',
    shortDay: 'SAT',
    hours: [10, 30, 55, 75, 90, 95, 85, 70, 55, 40, 30, 20, 15, 12, 10, 10, 8, 5],
    peakHour: '10am',
    peakLabel: 'Packed',
    tip: 'Saturday 9–11am is the busiest window all week. Go at 5am or wait until afternoon.',
  },
  {
    day: 'Sunday',
    shortDay: 'SUN',
    hours: [8, 18, 35, 50, 65, 70, 60, 50, 38, 28, 20, 15, 12, 10, 8, 8, 5, 5],
    peakHour: '10am',
    peakLabel: 'Moderate',
    tip: 'Sunday is actually relaxed compared to Saturday. Great day for long accessory work.',
  },
];

/* Sri Lanka local time — get current day + hour */
function getCurrentDayIndex(): number {
  return new Date().getDay(); // 0=Sun…6=Sat
}

function getCurrentHourIndex(): number {
  const h = new Date().getHours(); // 0-23
  // Our data starts at 5am (index 0) → up to 10pm (index 17)
  const adjusted = h - 5;
  if (adjusted < 0) return -1;
  if (adjusted >= HOURS.length) return -1;
  return adjusted;
}

function getBusynessLabel(val: number): { label: string; color: string } {
  if (val >= 85) return { label: 'Packed', color: '#EF4444' };
  if (val >= 60) return { label: 'Busy', color: '#F97316' };
  if (val >= 35) return { label: 'Moderate', color: '#FACC15' };
  return { label: 'Quiet', color: '#22C55E' };
}

// Map JS day index (0=Sun) to WEEK_DATA index (0=Mon)
const JS_DAY_TO_DATA: Record<number, number> = {
  0: 6, // Sun
  1: 0, // Mon
  2: 1, // Tue
  3: 2, // Wed
  4: 3, // Thu
  5: 4, // Fri
  6: 5, // Sat
};

export function CrowdMeter() {
  const todayDataIdx = JS_DAY_TO_DATA[getCurrentDayIndex()];
  const [selectedDay, setSelectedDay] = useState<number>(todayDataIdx);
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);
  const [touchedHour, setTouchedHour] = useState<number | null>(null);

  const currentDay = WEEK_DATA[selectedDay];
  const currentHourIdx = getCurrentHourIndex();
  const isToday = selectedDay === todayDataIdx;

  // For the big "RIGHT NOW" live indicator
  const liveValue =
    isToday && currentHourIdx !== -1 ? currentDay.hours[currentHourIdx] : null;
  const liveBusyness = liveValue !== null ? getBusynessLabel(liveValue) : null;

  const activeHour = hoveredHour !== null ? hoveredHour : touchedHour !== null ? touchedHour : (currentHourIdx !== -1 ? currentHourIdx : 7);
  const displayHour = activeHour;
  const displayValue = currentDay.hours[Math.max(0, displayHour)];
  const displayBusyness = getBusynessLabel(displayValue);

  return (
    <section
      id="crowd-meter"
      className="relative py-24 bg-[#0A0A0A] border-t border-[#333333] overflow-hidden"
    >
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <span
          className="font-heading text-[15vw] uppercase tracking-tighter whitespace-nowrap"
          style={{ WebkitTextStroke: '1px #151515', color: 'transparent' }}
        >
          LIVE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex h-2 w-2 bg-[#DC2626]" />
              </span>
              <p className="text-[#DC2626] text-xs font-bold uppercase tracking-[0.3em]">
                Live Gym Status
              </p>
            </div>
            <h2 className="text-display-section text-white mb-4">
              Crowd <span className="text-[#DC2626]">Meter</span>
            </h2>
            <p className="text-[#9CA3AF] text-lg max-w-2xl">
              Skip the wait. See when Elite Gym is dead quiet or packed wall-to-wall — before you
              drive in. Every squat rack, bench, and cable machine is yours at the right time.
            </p>
          </div>

          {/* Live NOW card */}
          {liveBusyness && liveValue !== null ? (
            <div className="border-2 border-[#DC2626] bg-black p-6 min-w-[200px] shrink-0">
              <p className="text-[#9CA3AF] text-[10px] uppercase tracking-[0.3em] mb-1">
                Right Now
              </p>
              <div
                className="font-heading text-4xl uppercase tracking-tight"
                style={{ color: liveBusyness.color }}
              >
                {liveBusyness.label}
              </div>
              <div className="flex items-end gap-2 mt-2">
                <span className="font-heading text-2xl text-white">{liveValue}%</span>
                <span className="text-[#9CA3AF] text-xs uppercase pb-1">occupancy</span>
              </div>
            </div>
          ) : (
            <div className="border-2 border-[#333333] bg-black p-6 min-w-[200px] shrink-0">
              <p className="text-[#9CA3AF] text-[10px] uppercase tracking-[0.3em] mb-1">
                Gym Hours
              </p>
              <div className="font-heading text-2xl text-white">5 AM – 10 PM</div>
              <p className="text-[#555555] text-xs mt-2 uppercase tracking-wider">Daily</p>
            </div>
          )}
        </div>

        {/* Day selector — DESKTOP: 7-column grid, MOBILE: horizontal scroll pills */}
        <div className="hidden md:grid grid-cols-7 gap-0 border border-[#333333] mb-0">
          {WEEK_DATA.map((d, i) => (
            <button
              key={d.shortDay}
              onClick={() => setSelectedDay(i)}
              className={`py-3 px-1 flex flex-col items-center gap-1 transition-none border-r border-[#333333] last:border-r-0
                ${
                  selectedDay === i
                    ? 'bg-[#DC2626] text-black'
                    : i === todayDataIdx
                    ? 'bg-[#1a1a1a] text-white'
                    : 'bg-transparent text-[#9CA3AF] hover:text-white hover:bg-[#111111]'
                }`}
            >
              <span className="font-heading text-sm sm:text-base uppercase tracking-tight">
                {d.shortDay}
              </span>
              {i === todayDataIdx && selectedDay !== i && (
                <span className="w-1 h-1 bg-[#DC2626]" />
              )}
            </button>
          ))}
        </div>

        {/* MOBILE: Day pills with horizontal scroll */}
        <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-4">
          {WEEK_DATA.map((d, i) => (
            <button
              key={d.shortDay}
              onClick={() => setSelectedDay(i)}
              className="shrink-0 flex flex-col items-center px-4 py-3 font-heading text-sm uppercase tracking-tight transition-none"
              style={{
                background: selectedDay === i ? '#DC2626' : i === todayDataIdx ? '#1a1a1a' : 'transparent',
                color: selectedDay === i ? '#000' : i === todayDataIdx ? '#fff' : '#9CA3AF',
                border: selectedDay === i ? '2px solid #DC2626' : '2px solid #222222',
                minWidth: '56px',
              }}
            >
              {d.shortDay}
              {i === todayDataIdx && <span className="block w-1 h-1 bg-[#DC2626] mt-1" style={{ opacity: selectedDay === i ? 0 : 1 }} />}
            </button>
          ))}
        </div>

        {/* Chart container — shared across both layouts */}
        <div className="border border-t-0 md:border-t-0 border-[#333333] bg-[#050505] p-4 sm:p-6">
          {/* Hover info bar */}
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <span className="font-heading text-3xl sm:text-4xl" style={{ color: displayBusyness.color }}>
                {displayBusyness.label}
              </span>
              <span className="text-[#9CA3AF] text-sm ml-3 uppercase tracking-wider">
                @ {HOURS[Math.max(0, displayHour)]}
              </span>
            </div>
            <span className="font-heading text-2xl text-white">
              {displayValue}%
            </span>
          </div>

          {/* Bars — touch + mouse interactive */}
          <div
            className="flex items-end gap-[2px] sm:gap-1 h-32 sm:h-40 md:h-48"
            onTouchMove={(e) => {
              const touch = e.touches[0];
              const target = e.currentTarget.getBoundingClientRect();
              const relX = touch.clientX - target.left;
              const idx = Math.floor((relX / target.width) * HOURS.length);
              if (idx >= 0 && idx < HOURS.length) setTouchedHour(idx);
            }}
            onTouchEnd={() => setTouchedHour(null)}
          >
            {currentDay.hours.map((val, i) => {
              const busyness = getBusynessLabel(val);
              const isCurrentHour = isToday && i === currentHourIdx;
              const isHovered = hoveredHour === i || touchedHour === i;
              const isPast = isToday && i < currentHourIdx;

              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center justify-end cursor-crosshair group relative h-full"
                  onMouseEnter={() => setHoveredHour(i)}
                  onMouseLeave={() => setHoveredHour(null)}
                >
                  {/* Tooltip on hover */}
                  {isHovered && (
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                      <div className="border border-[#333333] bg-black px-2 py-1 text-center min-w-[60px]">
                        <div className="font-heading text-lg" style={{ color: busyness.color }}>
                          {val}%
                        </div>
                        <div className="text-[9px] text-[#9CA3AF] uppercase tracking-wider whitespace-nowrap">
                          {HOURS[i]}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* The bar */}
                  <div
                    className="w-full transition-none relative overflow-hidden"
                    style={{
                      height: `${val}%`,
                      background: isCurrentHour
                        ? '#DC2626'
                        : isPast
                        ? '#1a1a1a'
                        : isHovered
                        ? busyness.color
                        : `${busyness.color}99`,
                    }}
                  >
                    {isCurrentHour && (
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px] bg-white"
                        style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* X-axis hour labels */}
          <div className="flex items-start gap-[2px] sm:gap-1 mt-2">
            {HOURS.map((h, i) => (
              <div key={h} className="flex-1 text-center">
                {i % 3 === 0 && (
                  <span
                    className={`text-[8px] sm:text-[10px] uppercase tracking-wider ${
                      isToday && i === currentHourIdx ? 'text-[#DC2626] font-bold' : 'text-[#444444]'
                    }`}
                  >
                    {h}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-3 sm:gap-6">
            {[
              { color: '#22C55E', label: 'Quiet' },
              { color: '#FACC15', label: 'Moderate' },
              { color: '#F97316', label: 'Busy' },
              { color: '#EF4444', label: 'Packed' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5" style={{ background: l.color }} />
                <span className="text-[10px] text-[#6B7280] uppercase tracking-wider">
                  {l.label}
                </span>
              </div>
            ))}
            {isToday && (
              <div className="flex items-center gap-2 ml-auto">
                <div className="w-2.5 h-2.5 bg-[#DC2626]" />
                <span className="text-[10px] text-[#DC2626] uppercase tracking-wider font-bold">
                  Now
                </span>
              </div>
            )}
          </div>

          {/* MOBILE: Touch hint */}
          <p className="md:hidden text-center text-[#333333] text-[9px] uppercase tracking-[0.2em] mt-3">
            Drag across chart to explore hours
          </p>
        </div>

        {/* Insight tip card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mt-0 border border-t-0 border-[#333333]">
          {/* Tip */}
          <div className="border-b md:border-b-0 md:border-r border-[#333333] bg-black p-6">
            <p className="text-[#DC2626] text-[10px] uppercase tracking-[0.3em] mb-2">
              Elite Gym Insider Tip — {currentDay.day}
            </p>
            <p className="text-white text-sm leading-relaxed">
              {currentDay.tip}
            </p>
          </div>

          {/* Best time block */}
          <div className="bg-[#0A0A0A] p-6">
            <p className="text-[#9CA3AF] text-[10px] uppercase tracking-[0.3em] mb-4">
              Best &amp; Worst Times — {currentDay.day}
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[#22C55E] text-xs uppercase tracking-wider font-bold">
                  ✓ Best Windows
                </span>
                <span className="text-[#9CA3AF] text-xs">
                  {currentDay.hours
                    .map((v, i) => ({ v, i }))
                    .filter((x) => x.v < 35 && x.i < 14)
                    .slice(0, 3)
                    .map((x) => HOURS[x.i])
                    .join(', ') || '5am – 6am'}
                </span>
              </div>
              <div className="h-px bg-[#1a1a1a]" />
              <div className="flex items-center justify-between">
                <span className="text-[#EF4444] text-xs uppercase tracking-wider font-bold">
                  ✕ Avoid
                </span>
                <span className="text-[#9CA3AF] text-xs">
                  {currentDay.hours
                    .map((v, i) => ({ v, i }))
                    .filter((x) => x.v >= 80)
                    .map((x) => HOURS[x.i])
                    .join(', ') || 'No peak times today'}
                </span>
              </div>
              <div className="h-px bg-[#1a1a1a]" />
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF] text-xs uppercase tracking-wider">
                  Peak Hour
                </span>
                <span className="font-heading text-base text-[#DC2626]">
                  {currentDay.peakHour}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mt-0 border border-t-0 border-[#333333]">
          {[
            { icon: '⏰', label: 'Opens', value: '5:00 AM' },
            { icon: '🏋️', label: 'Peak Hours', value: '4–7 PM' },
            { icon: '🌙', label: 'Closes', value: '10:00 PM' },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-4 p-5 bg-black ${
                i < 2 ? 'border-b md:border-b-0 md:border-r border-[#333333]' : ''
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-[#6B7280] text-[10px] uppercase tracking-[0.2em]">
                  {item.label}
                </p>
                <p className="font-heading text-xl text-white">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
