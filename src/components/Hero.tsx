import { Play, Info } from 'lucide-react';
import type { MemeSeries } from '../store/data';

interface HeroProps {
  series: MemeSeries;
  onUnlockClick: () => void;
}

export const Hero = ({ series, onUnlockClick }: HeroProps) => {
  return (
    <div className="relative h-[85vh] w-full">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${series.coverImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full max-w-3xl space-y-6">
        <div className="flex items-center gap-4 mb-4">
             <div className="px-2 py-1 bg-netflix-red text-white text-xs font-bold uppercase tracking-wider rounded-sm">
                Series
             </div>
             <div className="text-green-400 font-bold text-sm">
                {series.matchPercent}% Match
             </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
          {series.title}
        </h1>

        <p className="text-lg md:text-xl text-gray-200 drop-shadow-md line-clamp-3">
          {series.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button
            onClick={onUnlockClick}
            className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded font-bold hover:bg-opacity-90 transition transform hover:scale-105"
          >
            <Play fill="currentColor" size={24} />
            Unlock & Watch
          </button>

          <button className="flex items-center gap-2 px-8 py-3 bg-gray-500/70 text-white rounded font-bold hover:bg-gray-500/90 transition">
            <Info size={24} />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};
