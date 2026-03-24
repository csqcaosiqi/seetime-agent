import type { AgentId } from './agent'

export type MessageType = 'user' | 'thinking' | 'task-card' | 'action-card' | 'assistant'

export interface BaseMessage {
  id: string
  type: MessageType
  timestamp: Date
}

export interface UserMessage extends BaseMessage {
  type: 'user'
  text: string
  imageUrl?: string
}

export interface ThinkingMessage extends BaseMessage {
  type: 'thinking'
  isComplete: boolean
  thinkingText: string
  collapsed: boolean
}

export interface TaskCardMessage extends BaseMessage {
  type: 'task-card'
  taskId: string
  taskName: string
  agentId: AgentId
  steps: string[]
  isCreating: boolean
}

export interface ExecutionAction {
  id: string
  label: string
  progress: number
  status: 'pending' | 'running' | 'done'
}

export interface ActionCardMessage extends BaseMessage {
  type: 'action-card'
  stepIndex: number
  stepLabel: string
  actions: ExecutionAction[]
  status: 'running' | 'complete'
  collapsed: boolean
  totalCount: number
  completedCount: number
}

export interface AssistantMessage extends BaseMessage {
  type: 'assistant'
  text: string
}

export type Message = UserMessage | ThinkingMessage | TaskCardMessage | ActionCardMessage | AssistantMessage

export interface Conversation {
  id: string
  title: string
  agentId: AgentId
  createdAt: Date
  lastMessageAt: Date
  messages: Message[]
  taskIds: string[]
}
