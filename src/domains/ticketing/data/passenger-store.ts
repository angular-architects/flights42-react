import { create } from 'zustand';

export interface PassengerFilter {
  name: string;
  firstName: string;
}

interface PassengerState {
  filter: PassengerFilter;
  selected: Record<number, boolean>;
  setFilter: (filter: PassengerFilter) => void;
  updateSelected: (passengerId: number, selected: boolean) => void;
}

export const usePassengerStore = create<PassengerState>()((set) => ({
  filter: { name: 'Smith', firstName: '' },
  selected: {},
  setFilter: (filter) => set({ filter }),
  updateSelected: (passengerId, selected) =>
    set((state) => ({
      selected: { ...state.selected, [passengerId]: selected },
    })),
}));
