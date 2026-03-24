import { create } from 'zustand'
import type { Conversation, Message } from '../types/conversation'
import type { AgentId } from '../types/agent'
import { generateId } from '../lib/utils'
import { seedConversations } from '../data/mockScenarios'

interface ConversationState {
  conversations: Record<string, Conversation>
  searchQuery: string

  createConversation: (agentId: AgentId, title?: string) => string
  addMessage: (convId: string, msg: Message) => void
  updateMessage: (convId: string, msgId: string, patch: Partial<Message>) => void
  updateConversationTitle: (convId: string, title: string) => void
  addTaskToConversation: (convId: string, taskId: string) => void
  setSearchQuery: (q: string) => void
  getConversationList: () => Conversation[]
}

const now = new Date()
const seedData: Record<string, Conversation> = {}
seedConversations.forEach((s, i) => {
  const d = new Date(now.getTime() - (i + 1) * 3600000 * 24)
  seedData[s.id] = {
    id: s.id,
    title: s.title,
    agentId: s.agentId,
    createdAt: d,
    lastMessageAt: d,
    messages: [],
    taskIds: [],
  }
})

export const useConversationStore = create<ConversationState>((set, get) => ({
  conversations: seedData,
  searchQuery: '',

  createConversation: (agentId, title) => {
    const id = generateId()
    const conv: Conversation = {
      id,
      title: title || '新对话',
      agentId,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messages: [],
      taskIds: [],
    }
    set(s => ({ conversations: { [id]: conv, ...s.conversations } }))
    return id
  },

  addMessage: (convId, msg) => {
    set(s => {
      const conv = s.conversations[convId]
      if (!conv) return s
      return {
        conversations: {
          ...s.conversations,
          [convId]: {
            ...conv,
            messages: [...conv.messages, msg],
            lastMessageAt: new Date(),
          }
        }
      }
    })
  },

  updateConversationTitle: (convId, title) => {
    set(s => {
      const conv = s.conversations[convId]
      if (!conv) return s
      return { conversations: { ...s.conversations, [convId]: { ...conv, title } } }
    })
  },

  updateMessage: (convId, msgId, patch) => {
    set(s => {
      const conv = s.conversations[convId]
      if (!conv) return s
      return {
        conversations: {
          ...s.conversations,
          [convId]: {
            ...conv,
            messages: conv.messages.map(m => m.id === msgId ? { ...m, ...patch } as Message : m),
          }
        }
      }
    })
  },

  addTaskToConversation: (convId, taskId) => {
    set(s => {
      const conv = s.conversations[convId]
      if (!conv) return s
      return {
        conversations: {
          ...s.conversations,
          [convId]: { ...conv, taskIds: [...conv.taskIds, taskId] }
        }
      }
    })
  },

  setSearchQuery: (q) => set({ searchQuery: q }),

  getConversationList: () => {
    const { conversations, searchQuery } = get()
    const list = Object.values(conversations).sort(
      (a, b) => b.lastMessageAt.getTime() - a.lastMessageAt.getTime()
    )
    if (!searchQuery) return list
    return list.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
  },
}))
