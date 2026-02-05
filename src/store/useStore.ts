import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Video } from '../types';
import { storage } from '../lib/storage';

interface StoreState {
  videos: Video[];
  addVideo: (video: Video) => void;
  updateVideo: (id: string, video: Partial<Video>) => void;
  deleteVideo: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      videos: [],
      addVideo: (video) => set((state) => ({ videos: [...state.videos, video] })),
      updateVideo: (id, updatedVideo) =>
        set((state) => ({
          videos: state.videos.map((v) => (v.id === id ? { ...v, ...updatedVideo } : v)),
        })),
      deleteVideo: (id) =>
        set((state) => ({ videos: state.videos.filter((v) => v.id !== id) })),
    }),
    {
      name: 'tubevault-storage',
      storage: createJSONStorage(() => storage),
    }
  )
);
