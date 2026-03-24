import { create } from 'zustand'
import type { Task, TaskStep, StepStatus, StepResult } from '../types/task'
import type { AgentId } from '../types/agent'
import { AGENTS } from '../data/agents'
import { generateId } from '../lib/utils'

interface TaskState {
  tasks: Record<string, Task>

  createTask: (agentId: AgentId, conversationId: string, name: string) => string
  setActiveStep: (taskId: string, stepIndex: number) => void
  updateStepStatus: (taskId: string, stepIndex: number, status: StepStatus) => void
  setStepResult: (taskId: string, stepIndex: number, result: StepResult) => void
  updateStepResult: (taskId: string, stepIndex: number, patch: Partial<StepResult>) => void
  setStepEditing: (taskId: string, stepIndex: number, editing: boolean) => void
  setExecutingStep: (taskId: string, stepIndex: number) => void
  completeTask: (taskId: string) => void
  getTask: (taskId: string) => Task | undefined
  getTasksByConversation: (convId: string) => Task[]
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: {},

  createTask: (agentId, conversationId, name) => {
    const id = generateId()
    const agentDef = AGENTS.find(a => a.id === agentId)!
    const steps: TaskStep[] = agentDef.steps.map(s => ({
      index: s.index,
      id: s.id,
      label: s.label,
      shortLabel: s.shortLabel,
      status: 'not-started',
    }))
    const task: Task = {
      id,
      name,
      agentId,
      conversationId,
      createdAt: new Date(),
      status: 'running',
      steps,
      activeStepIndex: 1,
      executingStepIndex: 1,
    }
    set(s => ({ tasks: { ...s.tasks, [id]: task } }))
    return id
  },

  setActiveStep: (taskId, stepIndex) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return { tasks: { ...s.tasks, [taskId]: { ...task, activeStepIndex: stepIndex } } }
    })
  },

  updateStepStatus: (taskId, stepIndex, status) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return {
        tasks: {
          ...s.tasks,
          [taskId]: {
            ...task,
            steps: task.steps.map(step =>
              step.index === stepIndex ? { ...step, status } : step
            )
          }
        }
      }
    })
  },

  setStepResult: (taskId, stepIndex, result) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return {
        tasks: {
          ...s.tasks,
          [taskId]: {
            ...task,
            steps: task.steps.map(step =>
              step.index === stepIndex ? { ...step, result, status: 'complete' as StepStatus } : step
            )
          }
        }
      }
    })
  },

  updateStepResult: (taskId, stepIndex, patch) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return {
        tasks: {
          ...s.tasks,
          [taskId]: {
            ...task,
            steps: task.steps.map(step =>
              step.index === stepIndex && step.result
                ? { ...step, result: { ...step.result, ...patch } as StepResult }
                : step
            )
          }
        }
      }
    })
  },

  setStepEditing: (taskId, stepIndex, editing) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return {
        tasks: {
          ...s.tasks,
          [taskId]: {
            ...task,
            steps: task.steps.map(step =>
              step.index === stepIndex ? { ...step, isEditing: editing } : step
            )
          }
        }
      }
    })
  },

  setExecutingStep: (taskId, stepIndex) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return { tasks: { ...s.tasks, [taskId]: { ...task, executingStepIndex: stepIndex } } }
    })
  },

  completeTask: (taskId) => {
    set(s => {
      const task = s.tasks[taskId]
      if (!task) return s
      return { tasks: { ...s.tasks, [taskId]: { ...task, status: 'complete' } } }
    })
  },

  getTask: (taskId) => get().tasks[taskId],

  getTasksByConversation: (convId) =>
    Object.values(get().tasks).filter(t => t.conversationId === convId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
}))
