import { useState, useEffect } from 'react'
import { ChevronDown, ChevronUp, BrainCircuit } from 'lucide-react'
import type { ThinkingMessage as ThinkMsg } from '../../../types/conversation'

export function ThinkingMessage({ msg }: { msg: ThinkMsg }) {
  const [dots, setDots] = useState(1)
  const [localCollapsed, setLocalCollapsed] = useState(false)

  useEffect(() => {
    if (msg.isComplete) return
    const t = setInterval(() => setDots(d => (d % 3) + 1), 400)
    return () => clearInterval(t)
  }, [msg.isComplete])

  useEffect(() => {
    if (msg.isComplete) setLocalCollapsed(false)
  }, [msg.isComplete])

  return (
    <div style={{ marginBottom: 16, maxWidth: '82%' }}>
      <div style={{
        background: 'var(--bg-surface)',
        border: msg.isComplete ? '1px solid var(--border-subtle)' : '1px solid rgba(99,102,241,0.25)',
        borderRadius: 10, overflow: 'hidden',
        boxShadow: msg.isComplete ? 'none' : '0 0 16px var(--accent-glow-sm)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}>
        {/* Header */}
        <div
          onClick={() => msg.isComplete && setLocalCollapsed(c => !c)}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 12px',
            background: 'rgba(99,102,241,0.06)',
            cursor: msg.isComplete ? 'pointer' : 'default',
            userSelect: 'none',
          }}
        >
          <BrainCircuit size={13} style={{ color: 'var(--accent-light)', flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1, fontWeight: 500 }}>
            {msg.isComplete ? '思考过程' : `思考中${'·'.repeat(dots)}`}
          </span>

          {msg.isComplete ? (
            localCollapsed
              ? <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} />
              : <ChevronUp size={12} style={{ color: 'var(--text-muted)' }} />
          ) : (
            <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 5, height: 5, borderRadius: '50%',
                  background: 'var(--accent-light)',
                  animation: `pulse-dot 1.2s ${i * 0.2}s infinite ease-in-out`,
                }} />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        {msg.isComplete && !localCollapsed && (
          <div style={{
            padding: '10px 12px',
            fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.75,
            whiteSpace: 'pre-wrap', borderTop: '1px solid var(--border-subtle)',
          }}>
            {msg.thinkingText}
          </div>
        )}
      </div>
    </div>
  )
}
