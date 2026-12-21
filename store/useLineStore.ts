"use client";

import { create } from "zustand";

interface LineState {
  selectedLineId: string;
  setSelectedLineId: (id: string) => void;
}

export const useLineStore = create<LineState>((set) => ({
  selectedLineId: "A",
  setSelectedLineId: (id) => set({ selectedLineId: id }),
}));