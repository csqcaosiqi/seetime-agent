import type { AssistantMessage as AssistMsg } from '../../../types/conversation'
import { formatTime } from '../../../lib/utils'

export function AssistantMessage({ msg }: { msg: AssistMsg }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 20, maxWidth: '82%' }}>
      {/* Avatar */}
      <div style={{
        width: 30, height: 30, borderRadius: 9, flexShrink: 0,
        background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, color: '#fff', fontWeight: 800,
        boxShadow: '0 0 12px rgba(99,102,241,0.3)',
      }}>S</div>

      <div>
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          padding: '10px 14px',
          borderRadius: '4px 14px 14px 14px',
          fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.7,
        }}>
          {msg.text}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
          {formatTime(msg.timestamp)}
        </div>
      </div>
    </div>
  )
}
