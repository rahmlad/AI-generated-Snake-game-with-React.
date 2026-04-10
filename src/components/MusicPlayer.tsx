import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const PLAYLIST: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Synthesizer",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber2/300/300"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Synth Wave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/horizon3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Playback failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(err => console.error("Playback failed:", err));
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md bg-bg-dark border-2 border-magenta-500 p-6 shadow-[0_0_20px_rgba(255,0,255,0.3)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-magenta-500 animate-[scanline_3s_linear_infinite]" />
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex flex-col items-center gap-6">
        {/* Album Art: Distorted */}
        <div className="relative w-48 h-48 group border border-cyan-400">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale contrast-150"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          {/* Visualizer: Jarring */}
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-full bg-cyan-400/10 mix-blend-screen animate-pulse" />
            </div>
          )}
        </div>

        {/* Track Info: Machine Tone */}
        <div className="text-center space-y-1 w-full">
          <h3 className="text-2xl font-display text-cyan-400 tracking-tighter uppercase truncate">{currentTrack.title}</h3>
          <p className="text-magenta-500 font-mono text-xs uppercase tracking-widest">SOURCE: {currentTrack.artist}</p>
        </div>

        {/* Progress Bar: Raw */}
        <div className="w-full space-y-2">
          <div className="h-4 w-full bg-cyan-400/10 border border-cyan-400/30 relative">
            <motion.div
              className="h-full bg-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "linear", duration: 0.1 }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-cyan-400/50 uppercase tracking-tighter">
            <span>BIT_STREAM</span>
            <span>{progress.toFixed(2)}%_SYNC</span>
          </div>
        </div>

        {/* Controls: Jarring Contrast */}
        <div className="flex items-center gap-8">
          <button
            onClick={prevTrack}
            className="p-2 text-magenta-500 hover:text-cyan-400 transition-colors"
          >
            <SkipBack size={24} />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center bg-cyan-400 text-bg-dark hover:bg-magenta-500 transition-colors shadow-[0_0_15px_rgba(0,255,255,0.5)]"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>

          <button
            onClick={nextTrack}
            className="p-2 text-magenta-500 hover:text-cyan-400 transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>

        {/* Volume: Minimal */}
        <div className="flex items-center gap-2 text-cyan-400/30 w-full">
          <Volume2 size={12} />
          <div className="flex-1 h-0.5 bg-cyan-400/10">
            <div className="w-3/4 h-full bg-cyan-400/50" />
          </div>
        </div>
      </div>
    </div>
  );
};
