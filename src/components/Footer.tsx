import { ExternalLink, Flame, Shield, HelpCircle } from 'lucide-react';

export default function Footer() {
  const links = [
    { label: 'Official Website', url: 'https://wutheringwaves.kurogames.com/en/main', icon: ExternalLink },
    { label: 'Official Wiki', url: 'https://wutheringwaves.fandom.com/wiki/Wuthering_Waves_Wiki', icon: HelpCircle },
    { label: 'Kuro Games', url: 'https://www.kurogame.com/', icon: Shield },
  ];

  return (
    <footer className="mt-auto border-t border-white/5 bg-[#080a0c] py-10 px-4 sm:px-6 lg:px-8 text-slate-400">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Column 1: Game Summary */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold tracking-widest text-white uppercase text-base">
                WUTHERING <span className="text-[#00ffcc]">WAVES</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              An open-world action RPG featuring rich story-telling, fluid dynamic combat, and the unique Echo system where you turn defeated monsters into active skills. 
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono tracking-widest text-[#e5c158] uppercase">Official Links</h4>
            <div className="flex flex-col space-y-2">
              {links.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-[#00ffcc] transition-colors"
                  >
                    <span>{link.label}</span>
                    <Icon className="h-3 w-3" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 3: Disclaimer & Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono tracking-widest text-white uppercase flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#ff2e63]" />
              Fandom Hub
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              This is an unofficial, high-fidelity fan-made reference tool created to support the Wuthering Waves player base. Assets belong to Kuro Games.
            </p>
            <div className="text-[10px] text-slate-600 font-mono mt-2">
              Ver 1.1.0 • Built with React, Vite & Tailwind CSS
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 text-center text-xs text-slate-600 font-mono flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Wuthering Waves Database. All rights reserved.</p>
          <p className="hover:text-amber-400 cursor-pointer transition-colors">"Wake up, Rover. The silence is breaking."</p>
        </div>
      </div>
    </footer>
  );
}
