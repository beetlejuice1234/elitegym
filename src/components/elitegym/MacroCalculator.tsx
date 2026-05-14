import { useState, useCallback } from 'react';

type Goal = 'bulk' | 'cut' | 'maintain';
type Sex = 'male' | 'female';
type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

const ACTIVITY_LABELS: Record<ActivityLevel, { short: string; long: string }> = {
  sedentary: { short: 'Sedentary', long: 'Desk job, no exercise' },
  light: { short: 'Light', long: '1–3 days/week' },
  moderate: { short: 'Moderate', long: '3–5 days/week' },
  active: { short: 'Active', long: '6–7 days/week' },
  veryActive: { short: 'Very Active', long: '2× per day training' },
};

const GOAL_ADJUSTMENTS: Record<Goal, number> = {
  bulk: 300,
  cut: -500,
  maintain: 0,
};

const GOAL_MACROS: Record<Goal, { protein: number; carbs: number; fat: number }> = {
  bulk: { protein: 0.35, carbs: 0.45, fat: 0.2 },
  cut: { protein: 0.45, carbs: 0.3, fat: 0.25 },
  maintain: { protein: 0.3, carbs: 0.45, fat: 0.25 },
};

interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  bmr: number;
  tdee: number;
}

function calculateMacros(
  weight: number,
  height: number,
  age: number,
  sex: Sex,
  activity: ActivityLevel,
  goal: Goal
): MacroResult {
  const bmr =
    sex === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

  const tdee = Math.round(bmr * ACTIVITY_MULTIPLIERS[activity]);
  const calories = Math.max(1200, tdee + GOAL_ADJUSTMENTS[goal]);
  const macros = GOAL_MACROS[goal];

  return {
    calories,
    bmr: Math.round(bmr),
    tdee,
    protein: Math.round((calories * macros.protein) / 4),
    carbs: Math.round((calories * macros.carbs) / 4),
    fat: Math.round((calories * macros.fat) / 9),
  };
}

export function MacroCalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [sex, setSex] = useState<Sex>('male');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<Goal>('bulk');
  const [result, setResult] = useState<MacroResult | null>(null);
  const [calculated, setCalculated] = useState(false);

  // Mobile wizard step (0–3)
  const [mobileStep, setMobileStep] = useState(0);
  const MOBILE_STEPS = 4;

  const handleCalculate = useCallback(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    if (!w || !h || !a || w < 30 || w > 300 || h < 100 || h > 250 || a < 10 || a > 100) return;
    setResult(calculateMacros(w, h, a, sex, activity, goal));
    setCalculated(true);
  }, [weight, height, age, sex, activity, goal]);

  const goalConfig = {
    bulk: { label: 'BULK', sub: '+300 kcal surplus', color: '#22C55E' },
    maintain: { label: 'MAINTAIN', sub: 'TDEE balance', color: '#FFFFFF' },
    cut: { label: 'CUT', sub: '−500 kcal deficit', color: '#DC2626' },
  };

  const macroConfig = result
    ? [
        {
          label: 'PROTEIN',
          value: result.protein,
          unit: 'g',
          note: `${Math.round(result.protein * 4)} kcal`,
          color: '#DC2626',
          pct: GOAL_MACROS[goal].protein * 100,
          tip: 'Chicken, eggs, tuna, whey',
        },
        {
          label: 'CARBS',
          value: result.carbs,
          unit: 'g',
          note: `${Math.round(result.carbs * 4)} kcal`,
          color: '#FACC15',
          pct: GOAL_MACROS[goal].carbs * 100,
          tip: 'Rice, oats, sweet potato',
        },
        {
          label: 'FAT',
          value: result.fat,
          unit: 'g',
          note: `${Math.round(result.fat * 9)} kcal`,
          color: '#9CA3AF',
          pct: GOAL_MACROS[goal].fat * 100,
          tip: 'Nuts, olive oil, avocado',
        },
      ]
    : [];

  const stepLabels = ['Body Stats', 'Sex', 'Activity', 'Goal'];
  const canAdvanceStep = () => {
    if (mobileStep === 0) {
      const w = parseFloat(weight);
      const h = parseFloat(height);
      const a = parseInt(age);
      return w >= 30 && w <= 300 && h >= 100 && h <= 250 && a >= 10 && a <= 100;
    }
    return true;
  };

  return (
    <section
      id="macro-calculator"
      className="relative py-24 bg-black border-t border-[#333333] overflow-hidden"
    >
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <span
          className="font-heading text-[18vw] uppercase tracking-tighter whitespace-nowrap"
          style={{ WebkitTextStroke: '1px #111111', color: 'transparent' }}
        >
          MACROS
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[#DC2626] text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Free Tool — Dietary Guidance
          </p>
          <h2 className="text-display-section text-white mb-4">
            TDEE &amp; <span className="text-[#DC2626]">Macro</span> Calculator
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-3xl">
            Stop guessing. Every gram of rice, chicken, and tuna counts. Get your exact daily
            calorie target and macro split — built for{' '}
            <span className="text-white font-semibold">serious bulking or cutting</span>.
          </p>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP LAYOUT (lg+): side-by-side
        ══════════════════════════════════════ */}
        <div className="hidden lg:grid grid-cols-2 gap-0 border-2 border-[#333333]">
          {/* LEFT: Input Panel */}
          <div className="border-r-2 border-[#333333] bg-[#0A0A0A]">
            {/* Numeric Inputs */}
            <div className="border-b border-[#333333] p-6">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-4">
                01 / Body Stats
              </p>
              <div className="grid grid-cols-3 gap-0">
                {[
                  { id: 'weight', label: 'Body Weight', unit: 'KG', value: weight, setValue: setWeight, min: 30, max: 300, placeholder: '75' },
                  { id: 'height', label: 'Height', unit: 'CM', value: height, setValue: setHeight, min: 100, max: 250, placeholder: '175' },
                  { id: 'age', label: 'Age', unit: 'YRS', value: age, setValue: setAge, min: 10, max: 100, placeholder: '25' },
                ].map((f, i) => (
                  <div key={f.id} className={`${i < 2 ? 'border-r border-[#333333]' : ''}`}>
                    <label htmlFor={`desktop-${f.id}`} className="block px-4 pt-3 pb-1">
                      <span className="text-[#9CA3AF] text-[10px] uppercase tracking-[0.2em]">
                        {f.label}
                      </span>
                    </label>
                    <div className="flex items-baseline px-4 pb-4 gap-1">
                      <input
                        id={`desktop-${f.id}`}
                        type="number"
                        inputMode="numeric"
                        min={f.min}
                        max={f.max}
                        value={f.value}
                        placeholder={f.placeholder}
                        onChange={(e) => {
                          f.setValue(e.target.value);
                          setCalculated(false);
                        }}
                        className="w-full bg-transparent font-heading text-3xl text-white outline-none placeholder-[#333333] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <span className="text-[#DC2626] text-xs font-bold tracking-widest shrink-0">
                        {f.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sex toggle */}
            <div className="border-b border-[#333333] p-6">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-4">
                02 / Biological Sex
              </p>
              <div className="grid grid-cols-2 gap-0">
                {(['male', 'female'] as Sex[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSex(s); setCalculated(false); }}
                    className={`py-3 font-heading text-xl uppercase tracking-tight border transition-none ${
                      sex === s
                        ? 'bg-[#DC2626] text-black border-[#DC2626]'
                        : 'bg-transparent text-[#9CA3AF] border-[#333333] hover:text-white hover:border-white'
                    } ${s === 'male' ? 'border-r-0' : ''}`}
                  >
                    {s === 'male' ? '♂ Male' : '♀ Female'}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity level */}
            <div className="border-b border-[#333333] p-6">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-4">
                03 / Activity Level
              </p>
              <div className="space-y-0">
                {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((lvl, i) => (
                  <button
                    key={lvl}
                    onClick={() => { setActivity(lvl); setCalculated(false); }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left transition-none
                      border border-[#333333] ${i > 0 ? 'border-t-0' : ''}
                      ${
                        activity === lvl
                          ? 'bg-[#DC2626]/10 border-l-4 border-l-[#DC2626] text-white pl-3'
                          : 'bg-transparent text-[#9CA3AF] hover:text-white hover:bg-[#111111]'
                      }`}
                  >
                    <span className="text-sm">{ACTIVITY_LABELS[lvl].long}</span>
                    <span className="font-heading text-base shrink-0 ml-2">
                      ×{ACTIVITY_MULTIPLIERS[lvl]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Goal */}
            <div className="p-6">
              <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-4">
                04 / Your Goal
              </p>
              <div className="grid grid-cols-3 gap-0">
                {(Object.keys(goalConfig) as Goal[]).map((g, i) => {
                  const cfg = goalConfig[g];
                  return (
                    <button
                      key={g}
                      onClick={() => { setGoal(g); setCalculated(false); }}
                      className={`py-4 flex flex-col items-center gap-1 border transition-none
                        ${i < 2 ? 'border-r-0' : ''}
                        ${
                          goal === g
                            ? 'border-2 border-[#DC2626] bg-[#DC2626]/10'
                            : 'border border-[#333333] hover:border-white bg-transparent'
                        }`}
                    >
                      <span
                        className="font-heading text-lg uppercase tracking-tight"
                        style={{ color: goal === g ? cfg.color : '#9CA3AF' }}
                      >
                        {cfg.label}
                      </span>
                      <span className="text-[10px] text-[#6B7280] uppercase tracking-wider">
                        {cfg.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleCalculate}
                className="btn-mechanical-primary w-full mt-6 text-base py-4"
                style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '0.1em', fontSize: '1.1rem' }}
              >
                Calculate My Macros →
              </button>
            </div>
          </div>

          {/* RIGHT: Results Panel */}
          <div className="bg-[#050505] flex flex-col">
            {!calculated ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="font-heading text-8xl text-[#1a1a1a] mb-6 select-none" aria-hidden="true">?</div>
                <p className="font-heading text-2xl text-[#333333] uppercase tracking-tight">Fill in your stats</p>
                <p className="text-[#333333] text-sm mt-2 uppercase tracking-wider">Hit calculate to see your macros</p>
              </div>
            ) : result ? (
              <div className="flex-1 flex flex-col">
                <div className="border-b border-[#333333] p-6 bg-[#080808]">
                  <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-1">Your Daily Calorie Target</p>
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-6xl sm:text-7xl text-[#DC2626]">
                      {result.calories.toLocaleString()}
                    </span>
                    <span className="font-heading text-2xl text-[#333333]">KCAL</span>
                  </div>
                  <div className="mt-2 flex gap-4 text-xs text-[#6B7280] uppercase tracking-wider">
                    <span>BMR: {result.bmr.toLocaleString()} kcal</span>
                    <span>·</span>
                    <span>TDEE: {result.tdee.toLocaleString()} kcal</span>
                    <span>·</span>
                    <span className="font-bold" style={{ color: goalConfig[goal].color }}>
                      {goalConfig[goal].label}
                    </span>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-6">Macro Breakdown</p>
                  <div className="space-y-6">
                    {macroConfig.map((m) => (
                      <div key={m.label}>
                        <div className="flex items-baseline justify-between mb-2">
                          <div className="flex items-baseline gap-2">
                            <span className="font-heading text-2xl" style={{ color: m.color }}>
                              {m.value}g
                            </span>
                            <span className="text-[#9CA3AF] text-xs uppercase tracking-wider">{m.label}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[#6B7280] text-xs">{m.note}</span>
                            <span className="text-[#333333] text-xs ml-2">({m.pct.toFixed(0)}%)</span>
                          </div>
                        </div>
                        <div className="h-2 bg-[#1a1a1a] w-full overflow-hidden">
                          <div
                            className="h-full transition-none"
                            style={{ width: `${m.pct}%`, background: m.color, animation: 'barGrow 0.6s ease-out forwards' }}
                          />
                        </div>
                        <p className="text-[#555555] text-xs mt-1 uppercase tracking-wider">→ {m.tip}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border border-[#222222] bg-[#0A0A0A] p-4">
                    <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-3">Per-Meal Split (4 meals/day)</p>
                    <div className="grid grid-cols-4 gap-0">
                      {[
                        { label: 'CAL', value: Math.round(result.calories / 4).toLocaleString() },
                        { label: 'PRO', value: `${Math.round(result.protein / 4)}g` },
                        { label: 'CARB', value: `${Math.round(result.carbs / 4)}g` },
                        { label: 'FAT', value: `${Math.round(result.fat / 4)}g` },
                      ].map((cell, i) => (
                        <div key={cell.label} className={`text-center py-2 ${i < 3 ? 'border-r border-[#222222]' : ''}`}>
                          <div className="font-heading text-lg text-white">{cell.value}</div>
                          <div className="text-[10px] text-[#555555] uppercase tracking-widest">{cell.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[#333333] text-[10px] uppercase tracking-wider mt-4 leading-relaxed">
                    Based on Mifflin-St Jeor formula. Consult an Elite Gym trainer for a personalised plan.
                  </p>

                  <a href="tel:0771983017" className="btn-mechanical w-full mt-4 py-3 text-sm text-center">
                    Get a Custom Plan — 077 198 3017
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* ══════════════════════════════════════
            MOBILE LAYOUT: Step-by-step wizard
        ══════════════════════════════════════ */}
        <div className="lg:hidden">
          {/* Progress Bar */}
          {!calculated && (
            <>
              <div className="flex items-center gap-2 mb-6">
                {stepLabels.map((label, i) => (
                  <div key={label} className="flex items-center gap-2 flex-1">
                    <div className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className="w-full h-[3px] transition-none"
                        style={{ background: i <= mobileStep ? '#DC2626' : '#222222' }}
                      />
                      <span
                        className="text-[9px] uppercase tracking-wider"
                        style={{ color: i === mobileStep ? '#DC2626' : '#444444' }}
                      >
                        {label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Step 0: Body Stats */}
              {mobileStep === 0 && (
                <div className="border-2 border-[#333333] bg-[#0A0A0A]">
                  <div className="p-4 border-b border-[#333333] bg-[#111111]">
                    <p className="text-[#DC2626] text-[10px] uppercase tracking-[0.3em]">Step 01</p>
                    <p className="font-heading text-xl text-white uppercase">Enter Your Body Stats</p>
                  </div>
                  <div className="divide-y divide-[#222222]">
                    {[
                      { id: 'mob-weight', label: 'Body Weight', unit: 'KG', value: weight, setValue: setWeight, min: 30, max: 300, placeholder: '75', hint: '30–300 kg' },
                      { id: 'mob-height', label: 'Height', unit: 'CM', value: height, setValue: setHeight, min: 100, max: 250, placeholder: '175', hint: '100–250 cm' },
                      { id: 'mob-age', label: 'Age', unit: 'YRS', value: age, setValue: setAge, min: 10, max: 100, placeholder: '25', hint: '10–100 yrs' },
                    ].map((f) => (
                      <div key={f.id} className="flex items-center p-4 gap-4">
                        <div className="flex-1">
                          <label htmlFor={f.id} className="block text-[#9CA3AF] text-[10px] uppercase tracking-[0.2em] mb-1">
                            {f.label}
                          </label>
                          <div className="flex items-baseline gap-2">
                            <input
                              id={f.id}
                              type="number"
                              inputMode="decimal"
                              min={f.min}
                              max={f.max}
                              value={f.value}
                              placeholder={f.placeholder}
                              onChange={(e) => { f.setValue(e.target.value); setCalculated(false); }}
                              className="w-full bg-transparent font-heading text-4xl text-white outline-none placeholder-[#2a2a2a] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <span className="text-[#DC2626] text-sm font-bold tracking-widest shrink-0">{f.unit}</span>
                          </div>
                          <p className="text-[#444444] text-[10px] uppercase tracking-wider mt-1">{f.hint}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Sex */}
              {mobileStep === 1 && (
                <div className="border-2 border-[#333333] bg-[#0A0A0A]">
                  <div className="p-4 border-b border-[#333333] bg-[#111111]">
                    <p className="text-[#DC2626] text-[10px] uppercase tracking-[0.3em]">Step 02</p>
                    <p className="font-heading text-xl text-white uppercase">Biological Sex</p>
                  </div>
                  <div className="grid grid-cols-2">
                    {(['male', 'female'] as Sex[]).map((s, i) => (
                      <button
                        key={s}
                        onClick={() => { setSex(s); setCalculated(false); }}
                        className={`py-12 flex flex-col items-center gap-3 border transition-none ${i === 0 ? 'border-r-0' : ''} border-[#333333]
                          ${sex === s ? 'bg-[#DC2626] text-black' : 'bg-transparent text-[#9CA3AF]'}`}
                      >
                        <span className="text-4xl">{s === 'male' ? '♂' : '♀'}</span>
                        <span className="font-heading text-2xl uppercase tracking-tight">{s === 'male' ? 'Male' : 'Female'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Activity */}
              {mobileStep === 2 && (
                <div className="border-2 border-[#333333] bg-[#0A0A0A]">
                  <div className="p-4 border-b border-[#333333] bg-[#111111]">
                    <p className="text-[#DC2626] text-[10px] uppercase tracking-[0.3em]">Step 03</p>
                    <p className="font-heading text-xl text-white uppercase">Activity Level</p>
                  </div>
                  <div className="divide-y divide-[#222222]">
                    {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => { setActivity(lvl); setCalculated(false); }}
                        className={`w-full flex items-center justify-between p-4 text-left transition-none
                          ${activity === lvl ? 'bg-[#DC2626]/10 border-l-4 border-l-[#DC2626]' : 'hover:bg-[#111111]'}`}
                      >
                        <div>
                          <p className={`font-heading text-lg uppercase tracking-tight ${activity === lvl ? 'text-white' : 'text-[#9CA3AF]'}`}>
                            {ACTIVITY_LABELS[lvl].short}
                          </p>
                          <p className="text-[#555555] text-xs mt-0.5">{ACTIVITY_LABELS[lvl].long}</p>
                        </div>
                        <span className={`font-heading text-xl shrink-0 ml-4 ${activity === lvl ? 'text-[#DC2626]' : 'text-[#333333]'}`}>
                          ×{ACTIVITY_MULTIPLIERS[lvl]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Goal */}
              {mobileStep === 3 && (
                <div className="border-2 border-[#333333] bg-[#0A0A0A]">
                  <div className="p-4 border-b border-[#333333] bg-[#111111]">
                    <p className="text-[#DC2626] text-[10px] uppercase tracking-[0.3em]">Step 04</p>
                    <p className="font-heading text-xl text-white uppercase">Your Goal</p>
                  </div>
                  <div className="divide-y divide-[#222222]">
                    {(Object.keys(goalConfig) as Goal[]).map((g) => {
                      const cfg = goalConfig[g];
                      return (
                        <button
                          key={g}
                          onClick={() => { setGoal(g); setCalculated(false); }}
                          className={`w-full flex items-center justify-between p-5 transition-none
                            ${goal === g ? 'bg-[#DC2626]/10 border-l-4 border-l-[#DC2626]' : 'hover:bg-[#111111]'}`}
                        >
                          <div>
                            <p
                              className="font-heading text-2xl uppercase tracking-tight"
                              style={{ color: goal === g ? cfg.color : '#9CA3AF' }}
                            >
                              {cfg.label}
                            </p>
                            <p className="text-[#555555] text-xs uppercase tracking-wider mt-0.5">{cfg.sub}</p>
                          </div>
                          {goal === g && <span className="text-[#DC2626] text-xl">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Wizard navigation */}
              <div className="flex gap-3 mt-4">
                {mobileStep > 0 && (
                  <button
                    onClick={() => setMobileStep(mobileStep - 1)}
                    className="flex-1 py-4 border border-[#333333] text-white font-heading uppercase tracking-wider text-sm"
                  >
                    ← Back
                  </button>
                )}
                {mobileStep < MOBILE_STEPS - 1 ? (
                  <button
                    onClick={() => canAdvanceStep() && setMobileStep(mobileStep + 1)}
                    className="flex-1 py-4 font-heading uppercase tracking-wider text-sm transition-none"
                    style={{
                      background: canAdvanceStep() ? '#DC2626' : '#222222',
                      color: canAdvanceStep() ? '#000' : '#555',
                      cursor: canAdvanceStep() ? 'pointer' : 'not-allowed',
                    }}
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={handleCalculate}
                    className="btn-mechanical-primary flex-1 py-4 text-sm"
                    style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '0.1em' }}
                  >
                    Calculate →
                  </button>
                )}
              </div>
            </>
          )}

          {/* Mobile Results */}
          {calculated && result && (
            <div className="border-2 border-[#DC2626] bg-[#050505]">
              {/* Calorie hero */}
              <div className="p-6 border-b border-[#222222] text-center bg-[#080808]">
                <p className="text-[#9CA3AF] text-xs uppercase tracking-[0.2em] mb-2">Daily Calorie Target</p>
                <div className="font-heading text-7xl text-[#DC2626] leading-none mb-1">
                  {result.calories.toLocaleString()}
                </div>
                <div className="flex justify-center gap-3 text-xs text-[#6B7280] uppercase tracking-wider mt-2">
                  <span>BMR: {result.bmr.toLocaleString()}</span>
                  <span>·</span>
                  <span>TDEE: {result.tdee.toLocaleString()}</span>
                </div>
                <div
                  className="inline-block mt-3 px-3 py-1 font-heading text-sm uppercase tracking-wider"
                  style={{ background: `${goalConfig[goal].color}20`, color: goalConfig[goal].color }}
                >
                  {goalConfig[goal].label} MODE
                </div>
              </div>

              {/* Macros as big number blocks */}
              <div className="grid grid-cols-3 divide-x divide-[#222222]">
                {macroConfig.map((m) => (
                  <div key={m.label} className="p-4 text-center">
                    <div className="font-heading text-3xl" style={{ color: m.color }}>
                      {m.value}
                    </div>
                    <div className="text-[10px] text-[#555555] uppercase tracking-wider mt-0.5">g {m.label}</div>
                    <div className="text-[9px] text-[#444444] mt-0.5">{m.note}</div>
                  </div>
                ))}
              </div>

              {/* Progress bars */}
              <div className="p-5 space-y-4 border-t border-[#222222]">
                {macroConfig.map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] uppercase tracking-wider" style={{ color: m.color }}>{m.label}</span>
                      <span className="text-[10px] text-[#555555]">{m.pct.toFixed(0)}% of calories</span>
                    </div>
                    <div className="h-1.5 bg-[#1a1a1a] w-full overflow-hidden">
                      <div
                        className="h-full"
                        style={{ width: `${m.pct}%`, background: m.color }}
                      />
                    </div>
                    <p className="text-[#444444] text-[10px] mt-1">→ {m.tip}</p>
                  </div>
                ))}
              </div>

              {/* Per meal */}
              <div className="border-t border-[#222222] p-4">
                <p className="text-[#9CA3AF] text-[10px] uppercase tracking-[0.2em] mb-3">Per Meal (÷4)</p>
                <div className="grid grid-cols-4 gap-0 border border-[#222222]">
                  {[
                    { label: 'CAL', value: Math.round(result.calories / 4).toLocaleString() },
                    { label: 'PRO', value: `${Math.round(result.protein / 4)}g` },
                    { label: 'CARB', value: `${Math.round(result.carbs / 4)}g` },
                    { label: 'FAT', value: `${Math.round(result.fat / 4)}g` },
                  ].map((cell, i) => (
                    <div key={cell.label} className={`text-center py-3 ${i < 3 ? 'border-r border-[#222222]' : ''}`}>
                      <div className="font-heading text-lg text-white">{cell.value}</div>
                      <div className="text-[9px] text-[#555555] uppercase tracking-widest">{cell.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 flex flex-col gap-3 border-t border-[#222222]">
                <a href="tel:0771983017" className="btn-mechanical w-full py-3 text-sm text-center">
                  Get a Custom Plan — 077 198 3017
                </a>
                <button
                  onClick={() => { setCalculated(false); setMobileStep(0); setResult(null); }}
                  className="w-full py-3 border border-[#222222] text-[#9CA3AF] text-xs uppercase tracking-widest font-bold"
                >
                  Recalculate
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes barGrow {
          from { transform: scaleX(0); transform-origin: left; }
          to { transform: scaleX(1); transform-origin: left; }
        }
      `}</style>
    </section>
  );
}
