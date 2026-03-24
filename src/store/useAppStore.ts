import { create } from 'zustand'
import type { AgentId } from '../types/agent'

interface AppState {
  activeAgentId: AgentId | null
  activeConversationId: string | null
  activeTaskId: string | null
  canvasVisible: boolean
  mode: 'normal' | 'deep'
  sidebarTab: 'conversations' | 'tasks'

  selectAgent: (id: AgentId) => void
  setActiveConversation: (id: string | null) => void
  setActiveTask: (id: string | null) => void
  showCanvas: (taskId: string) => void
  hideCanvas: () => void
  setMode: (mode: 'normal' | 'deep') => void
  setSidebarTab: (tab: 'conversations' | 'tasks') => void
  reset: () => void
}

export const useAppStore = create<AppState>((set) => ({
  activeAgentId: null,
  activeConversationId: null,
  activeTaskId: null,
  canvasVisible: false,
  mode: 'normal',
  sidebarTab: 'conversations',

  selectAgent: (id) => set({ activeAgentId: id }),
  setActiveConversation: (id) => set({ activeConversationId: id }),
  setActiveTask: (id) => set({ activeTaskId: id }),
  showCanvas: (taskId) => set({ canvasVisible: true, activeTaskId: taskId }),
  hideCanvas: () => set({ canvasVisible: false }),
  setMode: (mode) => set({ mode }),
  setSidebarTab: (tab) => set({ sidebarTab: tab }),
  reset: () => set({ activeConversationId: null, activeTaskId: null, canvasVisible: false }),
}))
