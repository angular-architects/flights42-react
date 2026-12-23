import { create } from 'zustand';

interface DashboardPrefs {
  preventCaching: boolean;
}

export const useDashboardPrefs = create<DashboardPrefs>()(() => ({
  preventCaching: false,
}));
