import { Lock, CheckCircle } from 'lucide-react';
import type { MemeSeries } from '../store/data';
import { useAppStore } from '../store';

interface MemeRowProps {
  title: string;
  series: MemeSeries[];
  onEpisodeClick: (seriesId: string, episodeId: string) => void;
}

export const MemeRow = ({ title, series, onEpisodeClick }: MemeRowProps) => {
  const isUnlocked = useAppStore(state => state.isUnlocked);

  // Flatten episodes for display in the row for now, or just show series covers?
  // Netflix shows shows/movies in rows.
  // The prompt says "Meme Series" in carousels.
  // When clicking a series, normally it opens details.
  // For this MV "MemeFlix", let's show the episodes directly if possible, or the series.
  // "Meme Series" = "Show". "Episode" = "Meme".
  // Let's show Series in the carousel.

  return (
    <div className="py-8 pl-4 md:pl-12 relative z-10">
      <h2 className="text-xl md:text-2xl font-bold text-gray-100 mb-4 hover:text-white cursor-pointer transition">
        {title}
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide px-2">
        {series.map((s) => (
           <div key={s.id} className="flex-none group relative w-[200px] md:w-[280px] aspect-video bg-gray-800 rounded-md overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-20">
               <img
                 src={s.coverImage}
                 alt={s.title}
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <h3 className="font-bold text-white text-sm">{s.title}</h3>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-300">
                      <span className="text-green-400 font-bold">{s.matchPercent}% Match</span>
                      <span>{s.episodes.length} Episodes</span>
                  </div>
                   <div className="mt-3 flex gap-2">
                     {s.episodes.map((ep) => (
                        <div
                          key={ep.id}
                          onClick={() => onEpisodeClick(s.id, ep.id)}
                          className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:bg-white hover:text-black transition"
                          title={ep.title}
                        >
                            {isUnlocked(ep.id) ? <CheckCircle size={14} className="text-green-500" /> : <Lock size={14} />}
                        </div>
                     ))}
                   </div>
               </div>
           </div>
        ))}
      </div>
    </div>
  );
};
