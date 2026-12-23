import { create } from 'zustand';

export type AgentMode = 'plan' | 'execution';

export interface ChatConfig {
  agentId: string;
  planningAgentId?: string;
  greeting?: string;
}

interface AssistantState {
  chat: ChatConfig | null;
  mode: AgentMode;
  showChat: (chat: ChatConfig) => void;
  setMode: (mode: AgentMode) => void;
}

export const useAssistantStore = create<AssistantState>()((set) => ({
  chat: null,
  mode: 'execution',
  showChat: (chat) => set({ chat }),
  setMode: (mode) => set({ mode }),
}));
