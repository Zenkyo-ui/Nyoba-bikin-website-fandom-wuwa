import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, AlertTriangle, ShieldCheck, HelpCircle, Info, Sparkles, Plus, Minus,
  Grid, List, Swords, RefreshCw, Layers
} from 'lucide-react';
import { ECHO_CLASS_INFO, ECHOES_DATA } from '../data';
import { Echo } from '../types';

export default function EchoGuideView() {
  // Echo Slots Build State (5 slots default to standard post-apocalypse 4-3-1-1-1)
  const [slots, setSlots] = useState<number[]>([4, 3, 3, 1, 1]);
  const [selectedSetFilter, setSelectedSetFilter] = useState<string>('All');

  const totalCost = slots.reduce((a, b) => a + b, 0);

  const echoSets = [
    'All',
    'Sun-sinking Eclipse',
    'Rejuvenating Glow',
    'Moonlit Clouds',
    'Sierra Gale',
    'Void Thunder',
    'Freezing Frost',
    'Molten Rift'
  ];

  const handleSlotChange = (index: number, value: number) => {
    const updated = [...slots];
    // Values can only be 4 (Calamity/Overlord), 3 (Elite), or 1 (Common) in WuWa
    updated[index] = value;
    setSlots(updated);
  };

  const resetOptimalSet = (formula: '43311' | '44111' | '43111') => {
    if (formula === '43311') setSlots([4, 3, 3, 1, 1]);
    if (formula === '44111') setSlots([4, 4, 1, 1, 1]);
    if (formula === '43111') setSlots([4, 3, 1, 1, 1]);
  };

  const getCostRating = () => {
    if (totalCost === 12) {
      return {
        text: 'OPTIMAL BUILD (12/12) - High-efficiency setup! Syncs flawlessly with standard and endgame build presets.',
        color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
        icon: ShieldCheck
      };
    } else if (totalCost < 12) {
      return {
        text: `SUB-OPTIMAL (${totalCost}/12) - You have capacity left! Add higher-tier Overlord (4) or Elite (3) Echoes to boost your stats further.`,
        color: 'text-[#e5c158] border-yellow-500/20 bg-yellow-500/5',
        icon: Info
      };
    } else {
      return {
        text: `COST OVERLIMIT (${totalCost}/12) - Exceeds maximum boundary! Lower some slots. SOL-3 system cannot handle resonance points beyond 12.`,
        color: 'text-[#ff2e63] border-red-500/20 bg-[#ff2e63]/5',
        icon: AlertTriangle
      };
    }
  };

  const rating = getCostRating();
  const RatingIcon = rating.icon;

  const filteredEchoes = ECHOES_DATA.filter(echo => 
    selectedSetFilter === 'All' || echo.setName === selectedSetFilter
  );

  return (
    <div className="space-y-12 py-6 pb-20 animate-fade-in" id="echo-system-module">
      {/* 1. Header Information Banner */}
      <section className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl font-sans">
          Echo <span className="text-[#00ffcc]">System Guide</span>
        </h2>
        <p className="text-xs font-mono text-slate-400">Absorb defeated frequencies to harness active monster abilities and unlock stat multipliers</p>
      </section>

      {/* 2. Concept Breakdown & Interactive Build Simulator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="echo-core-guide-section">
        {/* Left Side (5/12): Slot Analyzer Block */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0d0f12]/60 p-6 backdrop-blur-md flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.4)]">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
              <Compass className="h-5 w-5 text-[#00ffcc]" />
              <h3 className="text-sm font-mono font-bold tracking-widest text-white uppercase">
                Interactive Cost Builder
              </h3>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Resonators have 5 total Echo slots. Cost values (4, 3, or 1) limit which combinations you can load together. Max aggregate cost may not exceed **12**.
            </p>

            {/* Configured Slots Display */}
            <div className="grid grid-cols-5 gap-2.5 pt-4" id="cost-slots-deck">
              {slots.map((val, idx) => (
                <div 
                  key={idx}
                  className={`rounded-xl border p-2 flex flex-col items-center justify-between text-center relative overflow-hidden transition-all duration-300
                    ${val === 4 ? 'bg-[#ff2e63]/5 border-[#ff2e63]/30 shadow-[0_0_15px_rgba(255,46,99,0.08)]' : 
                      val === 3 ? 'bg-amber-500/5 border-amber-500/30' : 
                      'bg-slate-500/5 border-slate-500/20'}`}
                >
                  <span className="text-[9px] font-mono text-slate-500 block uppercase mb-1">Slot {idx + 1}</span>
                  <span className="text-2xl font-black text-white font-mono mt-0.5 leading-none">{val}</span>
                  <span className="text-[10px] font-mono text-slate-400 mt-1">Cost</span>

                  {/* Incrementor Buttons */}
                  <div className="flex flex-col space-y-1 mt-3 w-full">
                    <button
                      onClick={() => handleSlotChange(idx, val === 1 ? 3 : val === 3 ? 4 : 4)}
                      disabled={val === 4}
                      className="rounded bg-white/5 hover:bg-white/10 text-white p-1 text-xs disabled:opacity-30 disabled:hover:bg-transparent pointer-events-auto cursor-pointer"
                    >
                      <Plus className="h-3 w-3 mx-auto" />
                    </button>
                    <button
                      onClick={() => handleSlotChange(idx, val === 4 ? 3 : val === 3 ? 1 : 1)}
                      disabled={val === 1}
                      className="rounded bg-white/5 hover:bg-white/10 text-white p-1 text-xs disabled:opacity-30 disabled:hover:bg-transparent pointer-events-auto cursor-pointer"
                    >
                      <Minus className="h-3 w-3 mx-auto" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Formula presets shortcut panel */}
            <div className="pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-2">Build Presets:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => resetOptimalSet('43311')}
                  className="rounded border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:border-[#00ffcc] hover:text-[#00ffcc] transition-colors cursor-pointer"
                >
                  4-3-3-1-1 (Optimal)
                </button>
                <button
                  onClick={() => resetOptimalSet('44111')}
                  className="rounded border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:border-amber-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  4-4-1-1-1 (Burst)
                </button>
                <button
                  onClick={() => resetOptimalSet('43111')}
                  className="rounded border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:border-[#ff2e63] hover:text-[#ff2e63] transition-colors cursor-pointer"
                >
                  4-3-1-1 (Low cost)
                </button>
              </div>
            </div>
          </div>

          {/* Feedback warning system logic card */}
          <div className={`mt-6 rounded-xl border p-4 flex items-start space-x-3 transition-colors duration-300 ${rating.color}`}>
            <RatingIcon className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-xs font-sans leading-relaxed">
              {rating.text}
            </p>
          </div>
        </div>

        {/* Right Side (7/12): Cost breakdown tier details */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#12161a]/40 p-6 backdrop-blur-md flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#e5c158] uppercase">
              Understanding Tiers & Drop Classification
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ECHO_CLASS_INFO.map((cls, idx) => (
                <div 
                  key={idx} 
                  className="rounded-xl border border-white/5 bg-black/30 p-4 space-y-1.5 hover:border-white/15 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-sans">{cls.className}</span>
                    <span className="rounded bg-[#00ffcc]/10 text-[#00ffcc] border border-[#00ffcc]/20 px-2 py-0.5 text-[9px] font-mono uppercase">Cost {cls.cost}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{cls.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 flex items-start space-x-3 text-xs text-yellow-500 leading-relaxed">
              <Info className="h-5 w-5 shrink-0 mt-0.5 text-yellow-500" />
              <p className="font-sans">
                <strong>Combat Tip:</strong> Loading exactly five Echoes from the same Set activates the premium **5-Piece Set Harmony** boost, rewarding you with huge passive Elemental DMG or restorative support multipliers. Always check set emblems below!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Echoes Database Grid */}
      <section className="space-y-6" id="echo-database-registry">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white uppercase sm:text-2xl font-sans">
              Echo <span className="text-[#00ffcc]">Set Database</span>
            </h3>
            <p className="text-xs font-mono text-slate-400 font-medium">Filter echoes by set harmony nodes to browse active skills</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" id="echo-filter-buttons">
            <span className="text-xs font-mono text-slate-500 sm:mr-1 uppercase">Set:</span>
            {echoSets.map((set) => {
              const isActive = selectedSetFilter === set;
              return (
                <button
                  key={set}
                  id={`filter-set-${set.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedSetFilter(set)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-mono font-medium transition-all cursor-pointer
                    ${isActive ? 'bg-[#00ffcc] text-black font-semibold' : 'border border-white/5 bg-black/30 text-slate-400 hover:bg-white/5'}`}
                >
                  {set === 'All' ? 'All Sets' : set.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Database Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" id="echoes-databox-grid">
          {filteredEchoes.map((echo) => (
            <div
              key={echo.id}
              className="rounded-xl border border-white/10 bg-[#12161a]/60 p-5 hover:border-[#00ffcc]/30 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_15px_rgba(0,255,204,0.03)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">
                    {echo.classType} Class
                  </span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase
                    ${echo.cost === 4 ? 'bg-[#ff2e63]/10 text-[#ff2e63] border border-[#ff2e63]/25' : 
                      echo.cost === 3 ? 'bg-amber-500/10 text-[#e5c158] border border-amber-500/25' : 
                      'bg-slate-400/10 text-slate-300 border border-slate-400/20'}`}
                  >
                    Cost {echo.cost}
                  </span>
                </div>

                <div>
                  <h4 className="text-lg font-black text-white uppercase tracking-tight font-sans">
                    {echo.name}
                  </h4>
                  <span className="text-[11px] font-mono text-[#00ffcc] font-semibold">{echo.setName}</span>
                </div>

                <div className="space-y-1 rounded bg-black/40 border border-white/5 p-2.5">
                  <span className="text-[9px] font-mono text-[#e5c158] uppercase block font-bold leading-normal">
                    Active Ability: {echo.activeSkill}
                  </span>
                  <p className="text-[11px] text-slate-400 leading-normal font-sans">
                    {echo.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 text-[10px] font-mono text-slate-500 flex justify-between">
                <span>Set Bonus:</span>
                <span className="text-right text-slate-400 w-2/3 line-clamp-1 truncate">{echo.setBonus}</span>
              </div>
            </div>
          ))}

          {filteredEchoes.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-white/10 p-12 text-center text-slate-500 font-sans">
              <Layers className="h-10 w-10 text-slate-600 mx-auto mb-3" />
              <p className="text-sm">No echoes found matching this Set filter.</p>
              <p className="text-xs text-slate-600 font-mono mt-1">Try other sets or select All Sets above.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
