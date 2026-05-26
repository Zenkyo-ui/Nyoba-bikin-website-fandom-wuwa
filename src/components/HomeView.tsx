import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, Calendar, Award, Terminal as TermIcon, Sparkles, AlertCircle, 
  Terminal, ArrowRight, Play, RefreshCw, Cpu, Database
} from 'lucide-react';
import { EVENTS_DATA } from '../data';
import heroBanner from '../assets/images/wuwa_hero_banner_1779759826517.png';

interface HomeViewProps {
  onExploreResonators: () => void;
  onExploreEchoes: () => void;
}

export default function HomeView({ onExploreResonators, onExploreEchoes }: HomeViewProps) {
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    'SOL-3 Satellite Ingress: SUCCESSFUL',
    'Cognitive Frequency Core online...',
    'Initialize Rover Resonance Tracker v1.1.0...',
    'Type "HELP" or click diagnostic actions below.'
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  // Time ticker for SOL-3 live countdowns
  const [timeLeft, setTimeLeft] = useState({ hrs: 14, mins: 32, secs: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        return { hrs: 24, mins: 0, secs: 0 }; // Loop/reset
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toUpperCase();
    if (!trimmed) return;

    let response = `Command not recognized: "${trimmed}". Type HELP for assistance.`;
    
    if (trimmed === 'HELP') {
      response = 'Available frequency codes: HELP, STATUS, WAKE, JINZHOU, SECRETS';
    } else if (trimmed === 'STATUS') {
      response = 'STATUS: Tacet Field Density: stable. Sentinel Jué Resonance: synchronized (98.4%).';
    } else if (trimmed === 'WAKE') {
      response = 'Rover Status: Woken. "The silence is breaking. Do not lose your grip on reality..."';
    } else if (trimmed === 'JINZHOU') {
      response = 'INFO: Jinzhou City, Magistrate Jinhsi presiding. Midnight Rangers guard the border.';
    } else if (trimmed === 'SECRETS') {
      response = 'DATABASE LOG: Shorekeeper coordinates found at: Black Shores virtual node 0x9F_92_A4.';
    }

    setTerminalHistory(prev => [...prev, `Rover@SOL3:~$ ${cmd}`, response]);
    setTerminalInput('');
  };

  const runDiagnostic = (action: string) => {
    setIsScanning(true);
    setScanResult(null);
    
    // Aesthetic simulated resonance scan
    setTimeout(() => {
      setIsScanning(false);
      if (action === 'tacet') {
        setScanResult('Tacet Fields Detected (Aethel Plain, Desorock Highland). Warning: High Echo drop rates detected!');
      } else if (action === 'overlord') {
        const bosses = ['Impermanence Heron (Aero)', 'Thundering Mephis (Electro)', 'Dreamless (Havoc)'];
        const randomBoss = bosses[Math.floor(Math.random() * bosses.length)];
        setScanResult(`Elite Alert: [${randomBoss}] active. Position tracked. Drop probability enhanced (40%).`);
      } else if (action === 'resonance') {
        setScanResult('Gacha Resonance Signal synchronized with Camellya banner. 5-star pity remaining: 34 wishes.');
      }
    }, 1200);
  };

  return (
    <div className="space-y-16 py-6 pb-20 animate-fade-in" id="home-view-container">
      {/* 1. Cinematic Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0f12]" id="hero-section">
        {/* Background Image with dark mask */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBanner}
            alt="Wuthering Waves Sci-fi Interface Banner"
            className="h-full w-full object-cover scale-[1.02] filter opacity-90 brightness-[0.70] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          {/* Holographic glowing lines overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f12] via-[#0d0f12]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d0f12] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#00ffcc]/5 to-transparent pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col justify-end px-6 pt-24 pb-12 sm:px-10 md:pt-40 md:pb-16 max-w-4xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 rounded-full border border-[#00ffcc]/30 bg-[#00ffcc]/10 px-3 py-1 text-xs font-mono font-medium text-[#00ffcc] w-fit shadow-[0_0_15px_rgba(0,255,204,0.15)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00ffcc] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00ffcc]"></span>
            </span>
            <span>WUTHERING WAVES 1.4 LIVE</span>
          </motion.div>

          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl uppercase font-sans leading-none"
            >
              Wake up, <span className="text-[#e5c158] drop-shadow-[0_0_15px_rgba(229,193,88,0.25)]">Rover</span>.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base text-slate-300 md:text-lg leading-relaxed font-sans"
            >
              The silence of the devastated world is breaking. Follow the resonance, discover powerful Resonators, and master the Echo cost system to defend humanity's final frontier.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={onExploreResonators}
              id="hero-explore-resonators"
              className="group relative flex items-center space-x-2 rounded-xl bg-[#e5c158] px-6 py-3.5 text-xs sm:text-sm font-semibold text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer"
            >
              <Database className="h-4.5 w-4.5" />
              <span>Explore Resonators</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onExploreEchoes}
              id="hero-explore-echoes"
              className="flex items-center space-x-2 rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 hover:border-[#00ffcc]/50 transition-all duration-300 cursor-pointer"
            >
              <TermIcon className="h-4.5 w-4.5 text-[#00ffcc]" />
              <span>Echo Cost system</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Frequencies Diagnostic Terminal */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12" id="interactive-diagnostic-section">
        {/* Terminal Box */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-black/60 p-6 backdrop-blur-md relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.4)]">
          <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-[#00ffcc]/30">FREQ_MODULE // SOL3</div>
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
              <Terminal className="h-4 w-4 text-[#00ffcc]" />
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#00ffcc] uppercase">
                Interactive Resonance Terminal
              </h3>
            </div>

            {/* Simulated Shell Terminal */}
            <div className="h-48 overflow-y-auto rounded-lg bg-[#07090b] p-4 text-xs font-mono text-emerald-400 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10" id="terminal-screen-history">
              {terminalHistory.map((line, idx) => (
                <div key={idx} className={line.startsWith('Rover@SOL3') ? 'text-white' : 'text-emerald-400'}>
                  {line}
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleCommand(terminalInput);
              }}
              className="flex items-center space-x-2"
              id="terminal-input-form"
            >
              <span className="font-mono text-xs text-slate-400">Rover@SOL3:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder='Type codes like HELP, STATUS, WAKE...'
                className="flex-1 rounded border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-xs text-white focus:border-[#00ffcc]/50 focus:outline-none focus:ring-1 focus:ring-[#00ffcc]/20"
                id="terminal-text-field"
              />
              <button
                type="submit"
                className="rounded-md bg-white/10 px-4 py-1.5 font-mono text-xs text-white hover:bg-emerald-500 hover:text-black transition-colors shrink-0"
                id="terminal-run-code"
              >
                EXEC
              </button>
            </form>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="text-xs font-mono text-slate-400 mb-2">Diagnostic Scan Triggers:</div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => runDiagnostic('tacet')}
                className="flex items-center space-x-1 rounded bg-[#00ffcc]/10 border border-[#00ffcc]/30 hover:border-[#00ffcc] text-[#00ffcc] px-2.5 py-1 text-[11px] font-mono transition-all cursor-pointer"
              >
                <Cpu className="h-3 w-3" />
                <span>Scan Tacet Fields</span>
              </button>
              <button
                type="button"
                onClick={() => runDiagnostic('overlord')}
                className="flex items-center space-x-1 rounded bg-[#e5c158]/10 border border-[#e5c158]/30 hover:border-[#e5c158] text-[#e5c158] px-2.5 py-1 text-[11px] font-mono transition-all cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Scan Elite Bosses</span>
              </button>
              <button
                type="button"
                onClick={() => runDiagnostic('resonance')}
                className="flex items-center space-x-1 rounded bg-[#ff2e63]/10 border border-[#ff2e63]/30 hover:border-[#ff2e63] text-[#ff2e63] px-2.5 py-1 text-[11px] font-mono transition-all cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                <span>Resonance Pull Rate</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scan Status Display */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12161a]/70 p-6 backdrop-blur-md relative overflow-hidden">
          <div className="space-y-4">
            <h4 className="text-sm font-mono font-semibold tracking-widest text-[#e5c158] uppercase">
              RESONANCE FEEDBACK LOG
            </h4>

            <div className="rounded-xl border border-white/5 bg-black/40 p-4 h-40 flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {isScanning ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <RefreshCw className="h-8 w-8 text-[#00ffcc] animate-spin mx-auto" />
                    <p className="font-mono text-xs text-[#00ffcc] tracking-widest">DECRYPTING WAVE FREQUENCIES...</p>
                  </motion.div>
                ) : scanResult ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2.5"
                  >
                    <AlertCircle className="h-8 w-8 text-[#e5c158] mx-auto" />
                    <div className="font-sans text-xs text-slate-200">{scanResult}</div>
                    <div className="text-[10px] text-slate-500 font-mono">Signal strength: 94.8% (SOL-3 Satellite)</div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1.5"
                  >
                    <Play className="h-8 w-8 text-slate-600 mx-auto" />
                    <p className="font-sans text-xs text-slate-500">No active frequency sweeps.</p>
                    <p className="text-[10px] text-slate-600 font-mono">Click a scan trigger on the left to intercept SOL-3 transmissions.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between text-xs font-mono">
            <div className="text-slate-500">Fandom Event Countdown:</div>
            <div className="text-[#00ffcc] flex items-center gap-1.5 font-bold">
              <Calendar className="h-3.5 w-3.5" />
              <span>{timeLeft.hrs}h {timeLeft.mins}m {timeLeft.secs}s</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Latest Events & Gacha Banners */}
      <section className="space-y-6" id="latest-news-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/15 pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl font-sans">
              Latest <span className="text-[#00ffcc]">Frequency</span> & Events
            </h2>
            <p className="text-xs font-mono text-slate-400">Current active game updates and custom rate-ups</p>
          </div>
          <span className="text-xs font-mono text-slate-500 border border-white/10 rounded-md px-2.5 py-1">SOURCE: KURO GAMES REGISTRY</span>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS_DATA.map((event) => (
            <div
              key={event.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12161a]/50 p-6 backdrop-blur-sm hover:border-[#00ffcc]/40 hover:shadow-[0_0_20px_rgba(0,255,204,0.05)] transition-all duration-300 group relative"
            >
              {/* Category tag */}
              <div className="flex items-center justify-between mb-4">
                <span className={`rounded px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider uppercase
                  ${event.category === 'Gacha Banner' ? 'bg-[#ff2e63]/10 text-[#ff2e63] border border-[#ff2e63]/30' : 
                    event.category === 'Limited Event' ? 'bg-[#00ffcc]/10 text-[#00ffcc] border border-[#00ffcc]/30' : 
                    'bg-amber-500/10 text-amber-500 border border-amber-500/30'}`}
                >
                  {event.category}
                </span>

                <span className={`text-[10px] font-mono font-medium flex items-center space-x-1 px-2 py-0.5 rounded-full
                  ${event.status === 'Ongoing' ? 'text-emerald-400 bg-emerald-500/5' : 'text-yellow-400 bg-yellow-500/5'}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${event.status === 'Ongoing' ? 'bg-emerald-400' : 'bg-yellow-400 animate-pulse'}`} />
                  <span>{event.status}</span>
                </span>
              </div>

              {/* Event Content */}
              <div className="space-y-3">
                <h4 className="text-base font-bold text-white leading-tight group-hover:text-[#00ffcc] transition-colors font-sans">
                  {event.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{event.description}</p>

                {/* Date tag */}
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono bg-black/30 w-fit px-2 py-1 rounded">
                  <Calendar className="h-3.5 w-3.5 text-slate-500" />
                  <span>{event.dateRange}</span>
                </div>
              </div>

              {/* Event rewards list if any */}
              <div className="mt-6 border-t border-white/5 pt-4 space-y-2">
                <div className="text-[10px] font-mono text-[#e5c158] uppercase flex items-center space-x-1">
                  <Award className="h-3.5 w-3.5" />
                  <span>Highlights</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {event.rewards.map((reward, i) => (
                    <span
                      key={i}
                      className="rounded bg-black/60 border border-white/5 px-2 py-0.5 text-[10px] text-slate-300 font-mono tracking-tight"
                    >
                      {reward}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
