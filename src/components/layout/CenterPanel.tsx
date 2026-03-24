import { useAppStore } from '../../store/useAppStore'
import { useConversationStore } from '../../store/useConversationStore'
import { AGENTS } from '../../data/agents'
import { AgentIcon } from '../AgentIcon'
import { ChatEmpty } from '../chat/ChatEmpty'
import { ChatMessageList } from '../chat/ChatMessageList'
import { ChatInput } from '../chat/ChatInput'
import type { AgentId } from '../../types/agent'

const AGENT_META: Record<AgentId, { color: string }> = {
  falcon:       { color: '#F59E0B' },
  tracking:     { color: '#818CF8' },
  surveillance: { color: '#10B981' },
}

export function CenterPanel() {
  const { activeConversationId, activeAgentId } = useAppStore()
  const { conversations } = useConversationStore()
  const conv = activeConversationId ? conversations[activeConversationId] : null
  const messages = conv?.messages ?? []
  const agent = activeAgentId ? AGENTS.find(a => a.id === activeAgentId) : null
  const agentMeta = activeAgentId ? AGENT_META[activeAgentId as AgentId] : null

  return (
    <div style={{
      flex: 1, minWidth: 0,
      display: 'flex', flexDirection: 'column',
      height: '100vh',
      borderRight: '1px solid var(--border-subtle)',
      background: 'var(--bg-base)',
    }}>
      {/* Header */}
      <div style={{
        padding: '0 20px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-sidebar)',
        display: 'flex', alignItems: 'center', gap: 10,
        minHeight: 52, flexShrink: 0,
      }}>
        {agent && agentMeta ? (
          <>
            <div style={{
              width: 28, height: 28, borderRadius: 7,
              background: `${agentMeta.color}18`,
              border: `1px solid ${agentMeta.color}33`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <AgentIcon agentId={agent.id} size={13} style={{ color: agentMeta.color }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              {conv ? (
                <>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
                    {conv.title}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 }}>
                    <span style={{ color: agentMeta.color }}>{agent.name}</span>
                    <span>·</span>
                    <span>{messages.length} 条消息</span>
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{agent.name}</div>
              )}
            </div>
            {/* Status badge */}
            <div style={{
              fontSize: 10, padding: '3px 8px', borderRadius: 20,
              background: 'rgba(34,197,94,0.1)', color: '#22C55E',
              border: '1px solid rgba(34,197,94,0.2)',
              fontWeight: 600, letterSpacing: '0.04em', flexShrink: 0,
            }}>
              在线
            </div>
          </>
        ) : (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>SeeTime Agent</div>
        )}
      </div>

      {/* Messages or empty */}
      {messages.length === 0 ? (
        <ChatEmpty agentId={activeAgentId} />
      ) : (
        <ChatMessageList messages={messages} />
      )}

      {/* Input */}
      <ChatInput />
    </div>
  )
}
