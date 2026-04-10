import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Activity, Terminal, Cpu, Radio } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-bg-dark text-cyan-400 font-sans selection:bg-magenta-500/50 overflow-x-hidden">
      {/* System Overlays */}
      <div className="noise-overlay" />
      <div className="scanlines" />

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 flex flex-col items-center gap-12">
        {/* Header: Cryptic Identification */}
        <header className="text-center space-y-6 w-full max-w-4xl">
          <div className="flex justify-between items-center border-b border-cyan-400/30 pb-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-tighter">
              <Terminal size={14} />
              <span>LOGGED_AS: R_L_ADARAMIDE</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-tighter">
              <span>STATUS: UNSTABLE</span>
              <Activity size={14} className="text-magenta-500 animate-pulse" />
            </div>
          </div>
          
          <div className="relative group cursor-none">
            <h1 
              className="text-6xl md:text-8xl font-display tracking-tighter text-cyan-400 glitch-container"
              data-text="NEON_RHYTHM"
            >
              NEON_RHYTHM
            </h1>
            <div className="absolute -top-4 -right-4 text-[10px] font-mono text-magenta-500 rotate-12 border border-magenta-500 px-1">
              v_ERR_404
            </div>
          </div>
          
          <div className="flex justify-center gap-12 border-y border-cyan-400/20 py-4">
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-magenta-500 font-display">DATA_COLLECTED</span>
              <div className="text-5xl font-display text-cyan-400 mt-2 tabular-nums">
                {score.toString().padStart(4, '0')}
              </div>
            </div>
          </div>
        </header>

        {/* Main Interface: Jarring Contrast Layout */}
        <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Rail: Machine Instructions */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-4">
            <div className="p-4 border-2 border-cyan-400 bg-cyan-400/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 animate-[scanline_2s_linear_infinite]" />
              <div className="flex items-center gap-2 text-cyan-400 font-display text-[10px] mb-4">
                <Cpu size={14} />
                CORE_INPUTS
              </div>
              <div className="space-y-2 font-sans text-lg">
                <div className="flex justify-between border-b border-cyan-400/20 pb-1">
                  <span className="text-magenta-500">[DIR]</span>
                  <span>ARROW_KEYS</span>
                </div>
                <div className="flex justify-between border-b border-cyan-400/20 pb-1">
                  <span className="text-magenta-500">[HLT]</span>
                  <span>SPACE_BAR</span>
                </div>
                <div className="flex justify-between border-b border-cyan-400/20 pb-1">
                  <span className="text-magenta-500">[RST]</span>
                  <span>SYS_REBOOT</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-magenta-500 bg-magenta-500/5">
              <div className="flex items-center gap-2 text-magenta-500 font-display text-[10px] mb-2">
                <Radio size={14} />
                SIGNAL_FEED
              </div>
              <p className="text-sm leading-tight text-magenta-500/80 italic">
                "THE GRID IS HUNGRY. FEED THE MACHINE. IGNORE THE STATIC."
              </p>
            </div>
          </div>

          {/* Center: The Void (Game) */}
          <div className="lg:col-span-6 flex flex-col items-center relative">
            <div className="absolute -inset-4 border border-cyan-400/10 pointer-events-none" />
            <SnakeGame onScoreChange={setScore} />
          </div>

          {/* Right Rail: Audio Module */}
          <div className="lg:col-span-3 flex justify-center">
            <MusicPlayer />
          </div>
        </main>

        {/* Footer: System Metadata */}
        <footer className="w-full max-w-6xl pt-8 border-t border-cyan-400/30 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-cyan-400/50 uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <span>© 2026_VOID_TECH</span>
            <span className="text-magenta-500">LINK_ESTABLISHED</span>
          </div>
          <div className="flex gap-8">
            <span className="animate-pulse">LATENCY: 0.003ms</span>
            <span className="text-magenta-500">ENCRYPTION: NONE</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
