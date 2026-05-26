import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ResonatorsView from './components/ResonatorsView';
import EchoGuideView from './components/EchoGuideView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#0d0f12] text-slate-100 flex flex-col font-sans relative antialiased selection:bg-[#00ffcc]/20 selection:text-[#00ffcc]" id="app-root-container">
      {/* Dynamic ambient blur mesh colors underlaying the body for cinematic vibe */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[#00ffcc]/3 filter blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-[#e5c158]/2 filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 h-[500px] w-[500px] rounded-full bg-[#ff2e63]/2 filter blur-[130px] pointer-events-none" />

      {/* Primary Navigation Hub */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container Stage */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 relative z-10" id="main-content-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full"
          >
            {activeTab === 'home' && (
              <HomeView 
                onExploreResonators={() => setActiveTab('resonators')} 
                onExploreEchoes={() => setActiveTab('echoes')} 
              />
            )}
            {activeTab === 'resonators' && <ResonatorsView />}
            {activeTab === 'echoes' && <EchoGuideView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Primary Footer Stage */}
      <Footer />
    </div>
  );
}
