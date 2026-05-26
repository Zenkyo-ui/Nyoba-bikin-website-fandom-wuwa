import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Filter, Star, Sparkles, X, ChevronRight, Check, Shield, Sword, ShieldAlert,
  SlidersHorizontal, Lightbulb, Compass, Award
} from 'lucide-react';
import { RESONATORS_DATA } from '../data';
import { Resonator, ElementType, WeaponType } from '../types';

export default function ResonatorsView() {
  const [selectedElement, setSelectedElement] = useState<ElementType | 'All'>('All');
  const [selectedWeapon, setSelectedWeapon] = useState<WeaponType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResonator, setSelectedResonator] = useState<Resonator | null>(null);

  // Available filters arrays
  const elements: (ElementType | 'All')[] = ['All', 'Aero', 'Electro', 'Fusion', 'Glacio', 'Havoc', 'Spectro'];
  const weapons: (WeaponType | 'All')[] = ['All', 'Broadblade', 'Sword', 'Pistols', 'Rectifier', 'Gauntlets'];

  // Filtration Engine
  const filteredResonators = useMemo(() => {
    return RESONATORS_DATA.filter((item) => {
      const matchElement = selectedElement === 'All' || item.element === selectedElement;
      const matchWeapon = selectedWeapon === 'All' || item.weapon === selectedWeapon;
      const matchQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.role.toLowerCase().includes(searchQuery.toLowerCase());
      return matchElement && matchWeapon && matchQuery;
    });
  }, [selectedElement, selectedWeapon, searchQuery]);

  // Color Mapping helper for elements
  const getElementColor = (el: ElementType) => {
    switch (el) {
      case 'Aero': return { theme: 'text-[#00ffcc]', border: 'border-[#00ffcc]/30', bg: 'bg-[#00ffcc]/5', glow: 'shadow-[0_0_15px_rgba(0,255,128,0.15)]', dot: 'bg-[#00ffcc]' };
      case 'Electro': return { theme: 'text-[#a855f7]', border: 'border-[#a855f7]/30', bg: 'bg-[#a855f7]/5', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.15)]', dot: 'bg-[#a855f7]' };
      case 'Fusion': return { theme: 'text-[#f97316]', border: 'border-[#f97316]/30', bg: 'bg-[#f97316]/5', glow: 'shadow-[0_0_15px_rgba(249,115,22,0.15)]', dot: 'bg-[#f97316]' };
      case 'Glacio': return { theme: 'text-[#06b6d4]', border: 'border-[#06b6d4]/30', bg: 'bg-[#06b6d4]/5', glow: 'shadow-[0_0_15px_rgba(6,182,212,0.15)] animate-pulse', dot: 'bg-[#06b6d4]' };
      case 'Havoc': return { theme: 'text-[#ff2e63]', border: 'border-[#ff2e63]/30', bg: 'bg-[#ff2e63]/5', glow: 'shadow-[0_0_15px_rgba(255,46,99,0.15)]', dot: 'bg-[#ff2e63]' };
      case 'Spectro': return { theme: 'text-[#e5c158]', border: 'border-[#e5c158]/30', bg: 'bg-[#e5c158]/5', glow: 'shadow-[0_0_15px_rgba(229,193,88,0.15)]', dot: 'bg-[#e5c158]' };
    }
  };

  return (
    <div className="space-y-8 py-6 pb-20 animate-fade-in" id="resonators-module">
      {/* Search and Filters Header */}
      <section className="space-y-6" id="resonators-filters-section">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl font-sans">
            Resonator <span className="text-[#e5c158]">Registry</span>
          </h2>
          <p className="text-xs font-mono text-slate-400">Sync with the consciousness index to inspect combatants and element traits</p>
        </div>

        {/* Filters Panel layout */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0f12]/60 p-5 md:p-6 backdrop-blur-md space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
          {/* Top row: Search and active state info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SlidersHorizontal className="h-4 w-4 text-slate-500" />
              </span>
              <input
                type="text"
                placeholder="Search Resonator registry by name or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00ffcc]/50 focus:outline-none focus:ring-1 focus:ring-[#00ffcc]/20 font-sans"
                id="search-resonator-field"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="text-xs font-mono text-slate-400 flex items-center space-x-2">
              <span>Synchronized:</span>
              <span className="text-[#00ffcc] font-semibold">{filteredResonators.length} Resonators matched</span>
            </div>
          </div>

          {/* Select Element filter row */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest block">Element Affinity:</span>
            <div className="flex flex-wrap gap-1.5" id="element-choices-container">
              {elements.map((el) => {
                const isActive = selectedElement === el;
                return (
                  <button
                    key={el}
                    id={`filter-el-${el.toLowerCase()}`}
                    onClick={() => setSelectedElement(el)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200 cursor-pointer
                      ${isActive ? 
                        el === 'All' ? 'bg-white text-black font-semibold' : 'bg-[#e5c158] text-black font-semibold shadow-[0_0_10px_rgba(229,193,88,0.2)]'
                        : 'border border-white/5 bg-black/30 text-slate-400 hover:bg-white/5 hover:text-white'}`}
                  >
                    {el}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select Weapon filter row */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest block">Weapon Type:</span>
            <div className="flex flex-wrap gap-1.5" id="weapon-choices-container">
              {weapons.map((weap) => {
                const isActive = selectedWeapon === weap;
                return (
                  <button
                    key={weap}
                    id={`filter-weap-${weap.toLowerCase()}`}
                    onClick={() => setSelectedWeapon(weap)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200 cursor-pointer
                      ${isActive ? 
                        weap === 'All' ? 'bg-white text-black font-semibold' : 'bg-[#00ffcc] text-black font-semibold shadow-[0_0_10px_rgba(0,255,204,0.2)]'
                        : 'border border-white/5 bg-black/30 text-slate-400 hover:bg-white/5 hover:text-white'}`}
                  >
                    {weap}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Characters List Grid */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" id="resonators-grid-layout">
        <AnimatePresence mode="popLayout">
          {filteredResonators.map((res) => {
            const colors = getElementColor(res.element);
            return (
              <motion.div
                key={res.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedResonator(res)}
                className={`relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#12161a]/40 p-5 backdrop-blur-sm cursor-pointer hover:border-white/25 transition-all duration-300 group overflow-hidden ${colors?.glow}`}
                id={`resonator-card-${res.id}`}
              >
                {/* Highlight gradient background overlay on hover */}
                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/80 to-transparent z-0 opacity-40 group-hover:opacity-75 transition-opacity" />

                {/* Top header: Rarity & Weapon Type */}
                <div className="relative z-10 flex items-center justify-between mb-2">
                  <div className="flex space-x-0.5">
                    {Array.from({ length: res.rarity }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500 group-hover:text-slate-300">
                    {res.weapon}
                  </span>
                </div>

                {/* Center Content: Character Card Title & Element Badge */}
                <div className="relative z-10 space-y-2 my-4">
                  <div className="flex items-baseline space-x-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${colors?.dot} ring-4 ring-black/40`} />
                    <span className={`text-[11px] font-mono tracking-wider uppercase font-bold ${colors?.theme}`}>
                      {res.element}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white uppercase group-hover:text-[#00ffcc] tracking-tight transition-colors font-sans decoration-px">
                    {res.name}
                  </h3>

                  <p className="text-[11px] font-mono text-slate-500 block truncate group-hover:text-amber-400 transition-colors">
                    {res.role}
                  </p>
                </div>

                {/* Hover Quote display */}
                <div className="relative z-10 h-10 overflow-hidden text-[11px] text-slate-400 italic font-sans line-clamp-2 border-l border-white/10 pl-2 mt-2">
                  {res.quote}
                </div>

                {/* View Terminal Action */}
                <div className="relative z-10 mt-5 border-t border-white/5 pt-3.5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">Spec: {res.specialty}</span>
                  <div className="text-[#00ffcc] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Inspect</span>
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredResonators.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-white/10 p-12 text-center text-slate-500 font-sans" id="empty-state-resonators">
            <SlidersHorizontal className="h-10 w-10 text-slate-600 mx-auto mb-3" />
            <p className="text-sm">No resonators match the selected filters.</p>
            <p className="text-xs text-slate-600 font-mono mt-1">Try resetting element or weapon filters above.</p>
          </div>
        )}
      </section>

      {/* 4. Detailed Single Character inspection Drawer / Modal */}
      <AnimatePresence>
        {selectedResonator && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" id="resonator-detail-overlay">
            {/* Modal backdrop wrapper card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-3xl w-full rounded-2xl border border-white/15 bg-[#0d0f12] overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh]"
              id="resonator-detail-modal"
            >
              {/* Top Banner accent color block */}
              <div className={`h-2.5 w-full bg-gradient-to-r from-[#00ffcc] via-[#e5c158] to-[#ff2e63]`} />

              {/* Modal Body Contents */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-white/10">
                
                {/* Header: Name, element, close button */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-black/50 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-slate-400">
                        {selectedResonator.weapon}
                      </span>
                      <div className="flex space-x-0.5">
                        {Array.from({ length: selectedResonator.rarity }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                      {selectedResonator.name}
                    </h3>
                    
                    <p className="text-xs font-mono text-[#00ffcc] flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00ffcc]" />
                      <span>{selectedResonator.element} Element // {selectedResonator.role}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedResonator(null)}
                    className="rounded-full border border-white/15 bg-black/40 p-2 text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                    id="close-resonator-modal"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Sub Quote banner */}
                <div className="bg-[#12161a] border-l-2 border-[#e5c158] p-4 rounded-r-lg">
                  <p className="text-xs sm:text-sm text-slate-300 italic font-sans">
                    {selectedResonator.quote}
                  </p>
                </div>

                {/* Grid info: description, stats, active skills */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left Column (5/12): Profile Bio & Base Stats */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Rover Memory Files</h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{selectedResonator.description}</p>
                    </div>

                    <div className="space-y-3.5 pt-4 border-t border-white/5">
                      <h4 className="text-xs font-mono font-bold text-[#e5c158] uppercase tracking-widest flex items-center gap-1.5">
                        <Award className="h-4.5 w-4.5" />
                        Base Attributes (Max Level 90)
                      </h4>
                      
                      <div className="space-y-2 font-mono text-xs text-slate-300">
                        <div className="flex items-center justify-between border-b border-white/5 pb-1">
                          <span className="text-slate-500">HP (Health Points)</span>
                          <span className="font-bold">{selectedResonator.stats.hp}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-white/5 pb-1">
                          <span className="text-slate-500">ATK (Attack Power)</span>
                          <span className="font-bold text-emerald-400">{selectedResonator.stats.atk}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">DEF (Core Defense)</span>
                          <span className="font-bold text-sky-400">{selectedResonator.stats.def}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (7/12): Active skill nodes detail */}
                  <div className="md:col-span-7 space-y-4 border-t md:border-t-0 md:border-l border-white/5 md:pl-6 pt-4 md:pt-0">
                    <h4 className="text-xs font-mono font-bold text-[#00ffcc] uppercase tracking-widest">Core Forte & Skill Mastery</h4>
                    
                    <div className="space-y-3">
                      {selectedResonator.skills.map((skill, i) => (
                        <div key={i} className="rounded-lg bg-black/50 border border-white/5 p-3.5 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white font-sans">{skill.name}</span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-[9px] font-mono text-slate-400 uppercase">{skill.type}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{skill.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom control row */}
              <div className="border-t border-white/10 bg-[#080a0c] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
                <span className="text-[11px]">Resonator Specialty Focus: {selectedResonator.specialty}</span>
                <button
                  onClick={() => setSelectedResonator(null)}
                  className="rounded bg-white/10 hover:bg-white text-black font-semibold px-4 py-1.5 transition-colors cursor-pointer"
                  id="modal-close"
                >
                  Close Inspection
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
