import { ExternalLink } from 'lucide-react'
import type { TaskCardMessage as TaskCardMsg } from '../../../types/conversation'
import { useAppStore } from '../../../store/useAppStore'
import { AGENTS } from '../../../data/agents'
import { AgentIcon } from '../../AgentIcon'
import type { AgentId } from '../../../types/agent'

const AGENT_META: Record<AgentId, { color: string; bg: string }> = {
  falcon:       { color: '#F59E0B', bg: 'rgba(245,158,11,0.08)'  },
  tracking:     { color: '#818CF8', bg: 'rgba(129,140,248,0.08)' },
  surveillance: { color: '#10B981', bg: 'rgba(16,185,129,0.08)'  },
}

export function TaskCardMessage({ msg }: { msg: TaskCardMsg }) {
  const { showCanvas } = useAppStore()
  const agent = AGENTS.find(a => a.id === msg.agentId)
  const meta = msg.agentId ? AGENT_META[msg.agentId as AgentId] : { color: '#6366F1', bg: 'rgba(99,102,241,0.08)' }

  return (
    <div style={{ marginBottom: 16, maxWidth: '82%' }}>
      <div style={{
        background: 'var(--bg-surface)',
        border: `1px solid ${meta.color}22`,
        borderRadius: 12, overflow: 'hidden',
        boxShadow: `0 4px 20px ${meta.color}10`,
      }}>
        {/* Header */}
        <div style={{
          padding: '11px 14px',
          background: meta.bg,
          borderBottom: `1px solid ${meta.color}18`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: `${meta.color}18`,
            border: `1px solid ${meta.color}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <AgentIcon agentId={agent?.id} size={15} style={{ color: meta.color }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2, fontWeight: 600, letterSpacing: '0.04em' }}>
              {agent?.name} · 推送任务
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
              {msg.taskName}
            </div>
          </div>
          <button
            onClick={() => showCanvas(msg.taskId)}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', borderRadius: 7,
              background: meta.color, border: 'none', cursor: 'pointer',
              color: '#fff', fontSize: 11, fontWeight: 600, flexShrink: 0,
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            <ExternalLink size={11} /> 查看
          </button>
        </div>

        {/* Steps */}
        <div style={{ padding: '10px 14px' }}>
          {msg.steps.map((step, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '6px 0',
              borderBottom: i < msg.steps.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, color: 'var(--accent-light)', fontWeight: 700,
              }}>
                {i + 1}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
