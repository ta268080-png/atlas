import { create } from "zustand";

interface AtlasState {
  scrollProgress: number;
  isLoaded: boolean;
  activeSection: string;
  mousePosition: { x: number; y: number };
  setScrollProgress: (progress: number) => void;
  setIsLoaded: (loaded: boolean) => void;
  setActiveSection: (section: string) => void;
  setMousePosition: (pos: { x: number; y: number }) => void;
}

export const useAtlasStore = create<AtlasState>((set) => ({
  scrollProgress: 0,
  isLoaded: false,
  activeSection: "hero",
  mousePosition: { x: 0, y: 0 },
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  setActiveSection: (section) => set({ activeSection: section }),
  setMousePosition: (pos) => set({ mousePosition: pos }),
}));
