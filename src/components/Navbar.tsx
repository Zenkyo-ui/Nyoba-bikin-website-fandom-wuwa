import { motion } from 'motion/react';
import { Sparkles, Database, Compass, Radio } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Terminal', icon: Radio },
    { id: 'resonators', label: 'Resonators', icon: Database },
    { id: 'echoes', label: 'Echo Guide', icon: Compass },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0d0f12]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Side: Game Title & Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex cursor-pointer items-center space-x-3 transition-opacity hover:opacity-90"
          id="nav-logo-container"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#00ffcc]/30 bg-black/60 shadow-[0_0_10px_rgba(0,255,204,0.15)]">
            <Sparkles className="h-5 w-5 text-[#00ffcc]" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2 animate-ping rounded-full bg-[#e5c158]" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2 rounded-full bg-[#e5c158]" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest text-white uppercase sm:text-base">
              Wuthering <span className="text-[#00ffcc]">Waves</span>
            </h1>
            <p className="text-[10px] font-mono tracking-wider text-slate-400">fandom database</p>
          </div>
        </div>

        {/* Center: Tabs Navigator */}
        <nav className="flex space-x-1 sm:space-x-2" id="nav-tabs-container">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-btn-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm tracking-wide transition-colors duration-200 outline-none
                  ${isActive ? 'text-[#00ffcc]' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-glow"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-[#00ffcc]/40 bg-[#00ffcc]/5 shadow-[0_0_15px_rgba(0,255,204,0.08)]"
                  />
                )}
                <Icon className="h-4 w-4 relative z-10" />
                <span className="relative z-10 hidden sm:inline">{item.label}</span>
                <span className="relative z-10 inline sm:hidden">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Side: Quick Stats indicator / Rover Mode */}
        <div className="hidden md:flex items-center space-x-4 text-xs font-mono" id="nav-status-indicator">
          <div className="flex items-center space-x-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 px-3 py-1 text-[#e5c158]">
            <span className="h-2 w-2 rounded-full bg-[#e5c158] animate-pulse" />
            <span>SOL-3: Lvl 8</span>
          </div>
          <div className="text-slate-400 border-l border-white/10 pl-4">
            UTC +8
          </div>
        </div>
      </div>
    </header>
  );
}
