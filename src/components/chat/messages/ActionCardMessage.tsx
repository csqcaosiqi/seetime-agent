import { useState } from 'react'
import { ChevronDown, ChevronUp, Zap, CheckCircle2, Loader2 } from 'lucide-react'
import type { ActionCardMessage as ActionCardMsg } from '../../../types/conversation'

export function ActionCardMessage({ msg }: { msg: ActionCardMsg }) {
  const [expanded, setExpanded] = useState(true)
  const isRunning = msg.status === 'running'
  const progress = Math.round((msg.completedCount / msg.totalCount) * 100)

  return (
    <div style={{ marginBottom: 14, maxWidth: '82%' }}>
      <div style={{
        background: 'var(--bg-surface)',
        border: `1px solid ${isRunning ? 'rgba(99,102,241,0.3)' : 'var(--border-subtle)'}`,
        borderRadius: 10, overflow: 'hidden',
        boxShadow: isRunning ? '0 0 16px var(--accent-glow-sm)' : 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}>
        {/* Header */}
        <div
          onClick={() => setExpanded(e => !e)}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 12px', cursor: 'pointer',
            background: 'rgba(99,102,241,0.05)',
            userSelect: 'none',
          }}
        >
          <Zap size={12} style={{ color: 'var(--accent-light)', flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1, fontWeight: 500 }}>
            {msg.stepLabel}
          </span>

          {/* Progress pill */}
          <span style={{
            fontSize: 10, padding: '2px 8px', borderRadius: 8, fontWeight: 600,
            background: isRunning ? 'var(--accent-glow-sm)' : 'var(--success-bg)',
            color: isRunning ? 'var(--accent-light)' : 'var(--success)',
          }}>
            {isRunning
              ? `${msg.completedCount}/${msg.totalCount}`
              : `✓ ${msg.totalCount}`
            }
          </span>

          {expanded
            ? <ChevronUp size={11} style={{ color: 'var(--text-muted)' }} />
            : <ChevronDown size={11} style={{ color: 'var(--text-muted)' }} />
          }
        </div>

        {/* Overall progress bar */}
        {isRunning && (
          <div style={{ height: 2, background: 'var(--border-subtle)' }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-light) 100%)',
              width: `${progress}%`,
              transition: 'width 0.3s ease',
            }} />
          </div>
        )}

        {/* Actions */}
        {expanded && (
          <div style={{ padding: '8px 12px 10px' }}>
            {msg.actions.map(action => (
              <div key={action.id} style={{ marginTop: 7 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  {action.status === 'done' ? (
                    <CheckCircle2 size={12} style={{ color: 'var(--success)', flexShrink: 0 }} />
                  ) : action.status === 'running' ? (
                    <Loader2 size={12} style={{ color: 'var(--accent-light)', flexShrink: 0, animation: 'spin 1s linear infinite' }} />
                  ) : (
                    <div style={{ width: 12, height: 12, borderRadius: '50%', border: '1px solid var(--border-medium)', flexShrink: 0 }} />
                  )}
                  <span style={{ fontSize: 11, color: action.status === 'pending' ? 'var(--text-muted)' : 'var(--text-secondary)' }}>
                    {action.label}
                  </span>
                  {action.status !== 'pending' && (
                    <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-muted)', flexShrink: 0 }}>
                      {action.progress}%
                    </span>
                  )}
                </div>

                {action.status !== 'pending' && (
                  <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginLeft: 20 }}>
                    <div style={{
                      height: '100%', borderRadius: 2,
                      background: action.status === 'done'
                        ? 'var(--success)'
                        : 'linear-gradient(90deg, var(--accent) 0%, var(--accent-light) 100%)',
                      width: `${action.progress}%`,
                      transition: 'width 0.2s ease-out',
                    }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
