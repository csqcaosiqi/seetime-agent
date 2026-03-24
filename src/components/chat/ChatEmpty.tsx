import { useState } from 'react'
import { Telescope } from 'lucide-react'
import { AGENTS } from '../../data/agents'
import { AgentIcon } from '../AgentIcon'
import type { AgentId } from '../../types/agent'

interface Props {
  agentId: AgentId | null
}

const AGENT_META: Record<AgentId, { color: string; bg: string; glow: string }> = {
  falcon:       { color: '#F59E0B', bg: 'rgba(245,158,11,0.08)',  glow: 'rgba(245,158,11,0.2)' },
  tracking:     { color: '#818CF8', bg: 'rgba(129,140,248,0.08)', glow: 'rgba(129,140,248,0.2)' },
  surveillance: { color: '#10B981', bg: 'rgba(16,185,129,0.08)',  glow: 'rgba(16,185,129,0.2)' },
}

export function ChatEmpty({ agentId }: Props) {
  const agent = agentId ? AGENTS.find(a => a.id === agentId) : null
  const meta = agentId ? AGENT_META[agentId] : null

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 40px', textAlign: 'center',
      animation: 'fade-up 0.3s ease',
    }}>
      {agent && meta ? (
        <>
          {/* Avatar */}
          <div style={{
            width: 64, height: 64, borderRadius: 18, marginBottom: 20,
            background: meta.bg,
            border: `1px solid ${meta.color}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 32px ${meta.glow}`,
          }}>
            <AgentIcon agentId={agent.id} size={28} style={{ color: meta.color }} />
          </div>

          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, letterSpacing: '-0.02em' }}>
            {agent.fullName}
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>
            {agent.greeting}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 320, lineHeight: 1.7, marginBottom: 32 }}>
            {agent.description}
          </div>

          {/* Suggestion chips */}
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            快速开始
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 440 }}>
            {getSuggestions(agent.id as AgentId).map((s, i) => (
              <SuggestionChip key={i} text={s} color={meta.color} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div style={{
            width: 72, height: 72, borderRadius: 22, marginBottom: 24,
            background: 'var(--accent-glow-sm)',
            border: '1px solid var(--border-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px var(--accent-glow)',
          }}>
            <Telescope size={32} style={{ color: 'var(--accent-light)' }} />
          </div>

          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, letterSpacing: '-0.02em' }}>
            你好，有哪些任务需要处理
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 280, lineHeight: 1.7 }}>
            从左侧选择一个 See 智能体开始工作
          </div>

          {/* Agent hints */}
          <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
            {AGENTS.map(a => {
              const m = AGENT_META[a.id as AgentId]
              return (
                <div key={a.id} style={{
                  padding: '10px 14px', borderRadius: 10,
                  background: m.bg,
                  border: `1px solid ${m.color}22`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                  minWidth: 72,
                }}>
                  <AgentIcon agentId={a.id} size={18} style={{ color: m.color }} />
                  <span style={{ fontSize: 11, color: m.color, fontWeight: 600 }}>{a.name}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

function SuggestionChip({ text, color }: { text: string; color: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '7px 14px', borderRadius: 20,
        background: hovered ? `${color}18` : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hovered ? color + '44' : 'var(--border-subtle)'}`,
        fontSize: 12, color: hovered ? color : 'var(--text-secondary)',
        cursor: 'pointer', transition: 'all 0.15s ease',
      }}
    >
      {text}
    </button>
  )
}

function getSuggestions(agentId: AgentId): string[] {
  const map: Record<AgentId, string[]> = {
    falcon:       ['追踪一辆白色轿车', '查找车牌为京B·88888的车辆', '分析昨日案发区域过车记录'],
    tracking:     ['追踪可疑人员行动轨迹', '还原嫌疑人昨日行程', '查找同一人多次出现记录'],
    surveillance: ['对目标人员实施布控', '配置区域预警规则', '下发全市重点布控任务'],
  }
  return map[agentId] || []
}
