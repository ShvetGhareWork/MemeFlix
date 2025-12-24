import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, SkipForward, RotateCcw } from 'lucide-react';
import type { MemeEpisode } from '../store/data';

interface PlayerProps {
  episode: MemeEpisode;
  matchScore?: number;
  onClose: () => void;
  onNext?: () => void;
}

export const Player = ({ episode, matchScore, onClose, onNext }: PlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    console.log("Player mounted for:", episode.title);
    return () => console.log("Player unmounted");
  }, [episode]);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 2500);
  };

  useEffect(() => {
    handleMouseMove();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.5));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      key="player-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden"
      style={{ zIndex: 9999 }}
      onMouseMove={handleMouseMove}
      onClick={handleMouseMove}
    >
      <div className="w-full h-full flex items-center justify-center relative">
        <img
          src={episode.videoUrl}
          alt={episode.title}
          className="max-h-screen max-w-full object-contain pointer-events-none select-none"
        />

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
             <Play className="w-20 h-20 text-white opacity-80" fill="currentColor" />
          </div>
        )}
      </div>

      <motion.div
         initial={{ opacity: 1, y: -50 }}
         animate={{ opacity: 0, y: 0 }}
         transition={{ delay: 3, duration: 1 }}
         className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-green-600/90 text-white px-6 py-2 rounded-full font-bold shadow-lg pointer-events-none flex items-center gap-2"
      >
        <span>EPISODE UNLOCKED</span>
        {matchScore && <span>• {matchScore}% Match</span>}
      </motion.div>

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col justify-between p-8 bg-gradient-to-b from-black/60 via-transparent to-black/80"
          >
            <div className="flex justify-between items-start">
               <div className="flex items-center gap-2">
                 <span className="text-netflix-red font-bold text-2xl tracking-tighter">MEMEFLIX</span>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
                 <X size={32} className="text-white" />
               </button>
            </div>

            <div className="space-y-4 max-w-5xl mx-auto w-full pb-8">
              <div className="w-full h-1.5 bg-gray-600 rounded-full cursor-pointer relative group overflow-hidden">
                 <div
                   className="h-full bg-netflix-red relative"
                   style={{ width: `${progress}%` }}
                 >
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-netflix-red rounded-full shadow scale-0 group-hover:scale-125 transition-transform" />
                 </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                   <button onClick={togglePlay} className="hover:text-gray-300 transition">
                      {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
                   </button>

                   <button
                     onClick={() => setProgress(0)}
                     className="hover:text-gray-300 transition"
                     title="Replay"
                   >
                      <RotateCcw size={28} />
                   </button>

                   {onNext && (
                     <button onClick={onNext} className="hover:text-gray-300 transition">
                        <SkipForward size={32} fill="currentColor" />
                     </button>
                   )}
                </div>

                <div className="text-center">
                    <h3 className="text-lg font-bold text-white">{episode.title}</h3>
                    <p className="text-gray-400 text-sm">{matchScore ? `Match Confidence: ${matchScore}%` : 'Season 1'}</p>
                </div>

                <div className="flex items-center gap-4">
                    <button className="px-4 py-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded border border-white/20">
                        Skip Intro
                    </button>
                    <button className="text-gray-400 hover:text-white transition">
                        Episodes
                    </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
