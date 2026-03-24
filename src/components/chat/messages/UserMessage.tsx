import type { UserMessage as UserMsg } from '../../../types/conversation'
import { formatTime } from '../../../lib/utils'

export function UserMessage({ msg }: { msg: UserMsg }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
      <div style={{ maxWidth: '72%' }}>
        {msg.imageUrl && (
          <div style={{ marginBottom: 6, display: 'flex', justifyContent: 'flex-end' }}>
            <img
              src={msg.imageUrl}
              alt="上传图片"
              style={{ maxWidth: 220, maxHeight: 160, borderRadius: 10, border: '1px solid var(--border-subtle)', objectFit: 'cover' }}
            />
          </div>
        )}
        <div style={{
          background: 'linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)',
          color: '#fff',
          padding: '10px 14px',
          borderRadius: '14px 14px 4px 14px',
          fontSize: 13, lineHeight: 1.65,
          boxShadow: '0 4px 16px rgba(99,102,241,0.25)',
        }}>
          {msg.text}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'right', marginTop: 4 }}>
          {formatTime(msg.timestamp)}
        </div>
      </div>
    </div>
  )
}
