import { useRef, useCallback } from 'react'
import { useAppStore } from '../store/useAppStore'
import { useConversationStore } from '../store/useConversationStore'
import { useTaskStore } from '../store/useTaskStore'
import { startTaskFlow, executeStep } from '../lib/mockEngine'
import { generateId } from '../lib/utils'
import type { AgentId } from '../types/agent'

export function useTaskExecution() {
  const abortRef = useRef<AbortController | null>(null)

  const submitMessage = useCallback(async (text: string, imageUrl?: string) => {
    const { activeAgentId, activeConversationId, setActiveConversation } = useAppStore.getState()
    const { createConversation, addMessage } = useConversationStore.getState()

    if (!activeAgentId) return

    // Abort any running execution
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    // Create or use conversation; update title from first user message
    let convId = activeConversationId
    const { conversations } = useConversationStore.getState()
    const existingConv = convId ? conversations[convId] : null
    const isFirstMsg = !existingConv || existingConv.messages.length === 0
    if (!convId) {
      convId = createConversation(activeAgentId, text.slice(0, 18) + (text.length > 18 ? '...' : ''))
      setActiveConversation(convId)
    } else if (isFirstMsg) {
      // Update title with first message
      useConversationStore.getState().updateConversationTitle(convId, text.slice(0, 18) + (text.length > 18 ? '...' : ''))
    }

    // Add user message
    addMessage(convId, {
      id: generateId(),
      type: 'user',
      timestamp: new Date(),
      text,
      imageUrl,
    })

    // Check if it's a task-like query
    const isTask = isTaskQuery(text, activeAgentId)

    if (isTask) {
      await startTaskFlow(activeAgentId, convId, controller.signal)
    } else {
      // Free-form Q&A
      await freeFormResponse(convId, text, controller.signal)
    }
  }, [])

  const advanceStep = useCallback(async (taskId: string) => {
    const task = useTaskStore.getState().getTask(taskId)
    if (!task) return

    const { activeConversationId } = useAppStore.getState()
    if (!activeConversationId) return

    const nextStepIndex = task.executingStepIndex + 1
    if (nextStepIndex > task.steps.length) return

    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    await executeStep(taskId, activeConversationId, nextStepIndex, task.agentId, controller.signal)

    if (nextStepIndex === task.steps.length) {
      useTaskStore.getState().completeTask(taskId)
      useConversationStore.getState().addMessage(activeConversationId, {
        id: generateId(),
        type: 'assistant',
        timestamp: new Date(),
        text: `✅ 任务「${task.name}」已全部完成。画布中已生成完整的分析报告，您可在各步骤查阅详细结果，也可继续通过对话对结果进行调整。`,
      })
    }
  }, [])

  return { submitMessage, advanceStep }
}

function isTaskQuery(text: string, _agentId: AgentId): boolean {
  const taskKeywords = ['追踪', '查找', '查询', '分析', '布控', '帮我', '协助', '这辆', '这个人', '目标']
  return taskKeywords.some(k => text.includes(k))
}

async function freeFormResponse(convId: string, _text: string, signal: AbortSignal) {
  const { addMessage } = useConversationStore.getState()
  await new Promise(r => setTimeout(r, 800))
  if (signal.aborted) return

  const responses = [
    '好的，我已收到您的问题。请问您是否需要启动一个新的分析任务？您可以直接描述目标车辆或人员信息，我来为您制定追踪方案。',
    '明白了。如需进行车辆追踪或人员定位，请提供目标的基本特征信息，我将调用相应的专项智能体协助处理。',
    '收到。请告知具体的任务需求，包括目标描述、时间范围和重点区域，我将为您展开分析工作。',
  ]
  addMessage(convId, {
    id: generateId(),
    type: 'assistant',
    timestamp: new Date(),
    text: responses[Math.floor(Math.random() * responses.length)],
  })
}
