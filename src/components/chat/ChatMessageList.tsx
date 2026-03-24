import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Message } from '../../types/conversation'
import { UserMessage } from './messages/UserMessage'
import { ThinkingMessage } from './messages/ThinkingMessage'
import { TaskCardMessage } from './messages/TaskCardMessage'
import { ActionCardMessage } from './messages/ActionCardMessage'
import { AssistantMessage } from './messages/AssistantMessage'

interface Props {
  messages: Message[]
}

const messageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const } },
}

export function ChatMessageList({ messages }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, messages[messages.length - 1]])

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
      <AnimatePresence initial={false}>
        {messages.map(msg => {
          let content: React.ReactNode = null
          switch (msg.type) {
            case 'user': content = <UserMessage key={msg.id} msg={msg} />; break
            case 'thinking': content = <ThinkingMessage key={msg.id} msg={msg} />; break
            case 'task-card': content = <TaskCardMessage key={msg.id} msg={msg} />; break
            case 'action-card': content = <ActionCardMessage key={msg.id} msg={msg} />; break
            case 'assistant': content = <AssistantMessage key={msg.id} msg={msg} />; break
            default: return null
          }
          return (
            <motion.div
              key={msg.id}
              variants={messageVariants}
              initial="initial"
              animate="animate"
            >
              {content}
            </motion.div>
          )
        })}
      </AnimatePresence>
      <div ref={bottomRef} />
    </div>
  )
}
