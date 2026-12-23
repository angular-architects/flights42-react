import { create } from 'zustand';

export type AgentMode = 'plan' | 'execution';

export type ChatName = 'ticketing' | 'travelRefinement';

interface AssistantState {
  chat: ChatName | null;
  mode: AgentMode;
  showChat: (chat: ChatName) => void;
  setMode: (mode: AgentMode) => void;
}

export const useAssistantStore = create<AssistantState>()((set) => ({
  chat: null,
  mode: 'execution',
  showChat: (chat) => set({ chat }),
  setMode: (mode) => set({ mode }),
}));
