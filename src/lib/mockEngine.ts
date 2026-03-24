import { delay, generateId } from './utils'
import { useConversationStore } from '../store/useConversationStore'
import { useTaskStore } from '../store/useTaskStore'
import { useAppStore } from '../store/useAppStore'
import type { AgentId } from '../types/agent'
import type { ExecutionAction, ActionCardMessage } from '../types/conversation'
import type { StepResult } from '../types/task'
import {
  falconThinkingText, falconStep1, falconStep1Actions,
  falconStep2, falconStep2Actions,
  falconStep3, falconStep3Actions,
  falconStep4, falconStep4Actions,
  trackingThinkingText, trackingStep1, trackingStep2, trackingStep3, trackingStep4,
  surveillanceThinkingText, surveillanceStep1, surveillanceStep2, surveillanceStep3, surveillanceStep4,
} from '../data/mockScenarios'

interface ScenarioData {
  thinkingText: string
  taskName: string
  steps: Array<{
    result: StepResult
    actions: Array<{ id: string; label: string; progress: number; status: 'pending' | 'running' | 'done' }>
  }>
}

function getScenario(agentId: AgentId): ScenarioData {
  if (agentId === 'falcon') {
    return {
      thinkingText: falconThinkingText,
      taskName: '黄色面包车查找任务',
      steps: [
        { result: falconStep1, actions: falconStep1Actions },
        { result: falconStep2, actions: falconStep2Actions },
        { result: falconStep3, actions: falconStep3Actions },
        { result: falconStep4, actions: falconStep4Actions },
      ]
    }
  }
  if (agentId === 'tracking') {
    return {
      thinkingText: trackingThinkingText,
      taskName: '可疑人员轨迹追踪任务',
      steps: [
        { result: trackingStep1, actions: falconStep1Actions.map(a => ({ ...a, label: a.label.replace('车辆', '人像') })) },
        { result: trackingStep2, actions: falconStep2Actions },
        { result: trackingStep3, actions: falconStep3Actions },
        { result: trackingStep4, actions: falconStep4Actions },
      ]
    }
  }
  // surveillance
  return {
    thinkingText: surveillanceThinkingText,
    taskName: '目标人员布控任务',
    steps: [
      { result: surveillanceStep1, actions: falconStep1Actions },
      { result: surveillanceStep2, actions: falconStep2Actions },
      { result: surveillanceStep3, actions: falconStep3Actions },
      { result: surveillanceStep4, actions: falconStep4Actions },
    ]
  }
}

async function animateActions(
  convId: string,
  msgId: string,
  actions: ExecutionAction[],
  abortSignal: AbortSignal
) {
  const { updateMessage } = useConversationStore.getState()

  for (let i = 0; i < actions.length; i++) {
    if (abortSignal.aborted) return

    // Mark action as running
    const updatedActions = actions.map((a, idx) => ({
      ...a,
      status: idx < i ? 'done' as const : idx === i ? 'running' as const : 'pending' as const,
      progress: idx < i ? 100 : idx === i ? 0 : 0,
    }))
    updateMessage(convId, msgId, {
      actions: updatedActions,
      completedCount: i,
    } as Partial<ActionCardMessage>)

    await delay(300)
    if (abortSignal.aborted) return

    // Animate progress 0→100
    for (let p = 20; p <= 100; p += 20) {
      if (abortSignal.aborted) return
      const progressActions = actions.map((a, idx) => ({
        ...a,
        status: idx < i ? 'done' as const : idx === i ? 'running' as const : 'pending' as const,
        progress: idx < i ? 100 : idx === i ? p : 0,
      }))
      updateMessage(convId, msgId, { actions: progressActions } as Partial<ActionCardMessage>)
      await delay(120)
    }

    await delay(200)
  }

  // All done
  const doneActions = actions.map(a => ({ ...a, status: 'done' as const, progress: 100 }))
  updateMessage(convId, msgId, {
    actions: doneActions,
    status: 'complete',
    completedCount: actions.length,
  } as Partial<ActionCardMessage>)
}

export async function executeStep(
  taskId: string,
  convId: string,
  stepIndex: number,
  agentId: AgentId,
  abortSignal: AbortSignal
) {
  if (abortSignal.aborted) return

  const { updateStepStatus, setStepResult, setExecutingStep } = useTaskStore.getState()
  const { addMessage } = useConversationStore.getState()
  const { showCanvas } = useAppStore.getState()
  const scenario = getScenario(agentId)
  const stepData = scenario.steps[stepIndex - 1]

  // Mark step in progress
  updateStepStatus(taskId, stepIndex, 'in-progress')
  setExecutingStep(taskId, stepIndex)

  const task = useTaskStore.getState().getTask(taskId)
  const stepLabel = task?.steps[stepIndex - 1]?.label ?? `步骤${stepIndex}`

  // Add action card message
  const msgId = generateId()
  const initialActions: ExecutionAction[] = stepData.actions.map(a => ({
    ...a,
    status: 'pending' as const,
    progress: 0,
  }))

  const actionMsg: ActionCardMessage = {
    id: msgId,
    type: 'action-card',
    timestamp: new Date(),
    stepIndex,
    stepLabel,
    actions: initialActions,
    status: 'running',
    collapsed: false,
    totalCount: initialActions.length,
    completedCount: 0,
  }
  addMessage(convId, actionMsg)

  await delay(500)

  // Animate actions
  await animateActions(convId, msgId, initialActions, abortSignal)

  if (abortSignal.aborted) return

  await delay(400)

  // Set step result and show canvas
  setStepResult(taskId, stepIndex, stepData.result)
  showCanvas(taskId)

  // Switch canvas to this step
  useTaskStore.getState().setActiveStep(taskId, stepIndex)
}

export async function startTaskFlow(
  agentId: AgentId,
  convId: string,
  abortSignal: AbortSignal
): Promise<string | null> {
  if (abortSignal.aborted) return null

  const { addMessage, updateMessage } = useConversationStore.getState()
  const { createTask } = useTaskStore.getState()
  const { addTaskToConversation } = useConversationStore.getState()
  const scenario = getScenario(agentId)

  // 1. Show thinking
  const thinkingId = generateId()
  addMessage(convId, {
    id: thinkingId,
    type: 'thinking',
    timestamp: new Date(),
    isComplete: false,
    thinkingText: scenario.thinkingText,
    collapsed: true,
  })

  await delay(2200)
  if (abortSignal.aborted) return null

  updateMessage(convId, thinkingId, { isComplete: true, collapsed: false } as any)

  await delay(600)
  if (abortSignal.aborted) return null

  // 2. Create task
  const taskId = createTask(agentId, convId, scenario.taskName)
  addTaskToConversation(convId, taskId)

  const task = useTaskStore.getState().getTask(taskId)!
  const taskCardId = generateId()
  addMessage(convId, {
    id: taskCardId,
    type: 'task-card',
    timestamp: new Date(),
    taskId,
    taskName: scenario.taskName,
    agentId,
    steps: task.steps.map(s => s.shortLabel),
    isCreating: false,
  })

  await delay(800)
  if (abortSignal.aborted) return null

  // 3. Auto-execute step 1
  await executeStep(taskId, convId, 1, agentId, abortSignal)

  return taskId
}
