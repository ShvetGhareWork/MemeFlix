import { useState } from 'react';
import { useAppStore } from '../store';
import { Hero } from '../components/Hero';
import { MemeRow } from '../components/MemeRow';
import { Layout } from '../components/Layout';
import { UnlockModal } from '../components/UnlockModal';
import { Player } from '../components/Player';
import type { MemeEpisode } from '../store/data';
import { AnimatePresence } from 'framer-motion';

export const Home = () => {
  const series = useAppStore(state => state.series);
  const featuredSeries = series[0];
  const [selectedEpisode, setSelectedEpisode] = useState<MemeEpisode | null>(null);
  const [playingEpisode, setPlayingEpisode] = useState<MemeEpisode | null>(null);
  const [lastMatchScore, setLastMatchScore] = useState<number | undefined>(undefined);
  const isUnlocked = useAppStore(state => state.isUnlocked);

  const handleEpisodeClick = (seriesId: string, episodeId: string) => {
    const s = series.find(s => s.id === seriesId);
    if (!s) return;
    const ep = s.episodes.find(e => e.id === episodeId);
    if (!ep) return;

    if (isUnlocked(episodeId)) {
      setLastMatchScore(undefined);
      setPlayingEpisode(ep);
    } else {
      setSelectedEpisode(ep);
    }
  };

  return (
    <Layout>
      <Hero
        series={featuredSeries}
        onUnlockClick={() => {
            const firstLocked = featuredSeries.episodes.find(ep => !isUnlocked(ep.id));
            if (firstLocked) {
                setSelectedEpisode(firstLocked);
            } else {
                setPlayingEpisode(featuredSeries.episodes[0]);
            }
        }}
      />

      <div className="-mt-32 relative z-10 pb-20 space-y-4">
         <MemeRow
            title="Trending Now"
            series={series}
            onEpisodeClick={handleEpisodeClick}
         />
         <MemeRow
            title="Because You Unlocked 'The Jim Stare'"
            series={[...series].reverse()}
            onEpisodeClick={handleEpisodeClick}
         />
          <MemeRow
            title="Classics"
            series={series}
            onEpisodeClick={handleEpisodeClick}
         />
      </div>

      <AnimatePresence mode="wait">
        {selectedEpisode && (
            <UnlockModal
                key="unlock-modal"
                episode={selectedEpisode}
                onClose={() => setSelectedEpisode(null)}
                onUnlockSuccess={() => {
                    const ep = selectedEpisode;
                    setSelectedEpisode(null);
                    setPlayingEpisode(ep);
                    setLastMatchScore(88); // Mock score for transition
                }}
            />
        )}

        {playingEpisode && (
            <Player
                key="player-overlay"
                episode={playingEpisode}
                matchScore={lastMatchScore}
                onClose={() => setPlayingEpisode(null)}
            />
        )}
      </AnimatePresence>
    </Layout>
  );
};
