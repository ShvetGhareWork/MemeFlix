import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type MemeSeries, MOCK_SERIES } from './data';

interface AppState {
  unlockedEpisodes: string[]; // List of episode IDs
  series: MemeSeries[];
  unlockEpisode: (episodeId: string) => void;
  isUnlocked: (episodeId: string) => boolean;
  resetProgress: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      unlockedEpisodes: [],
      series: MOCK_SERIES,
      unlockEpisode: (episodeId) => {
        set((state) => ({
          unlockedEpisodes: [...state.unlockedEpisodes, episodeId],
        }));
      },
      isUnlocked: (episodeId) => {
        return get().unlockedEpisodes.includes(episodeId);
      },
      resetProgress: () => set({ unlockedEpisodes: [] }),
    }),
    {
      name: 'memeflix-storage',
    }
  )
);
