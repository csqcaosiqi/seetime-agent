import { useState, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { Send, ImagePlus, X, Zap } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { useTaskExecution } from '../../hooks/useTaskExecution'
import { AGENTS } from '../../data/agents'
import { useConversationStore } from '../../store/useConversationStore'
import { AgentIcon } from '../AgentIcon'
import type { AgentId } from '../../types/agent'

const AGENT_META: Record<AgentId, { color: string }> = {
  falcon:       { color: '#F59E0B' },
  tracking:     { color: '#818CF8' },
  surveillance: { color: '#10B981' },
}

export function ChatInput() {
  const [text, setText] = useState('')
  const [imageUrl, setImageUrl] = useState<string | undefined>()
  const [imageName, setImageName] = useState('')
  const [focused, setFocused] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { activeAgentId, activeConversationId, mode, setMode } = useAppStore()
  const { submitMessage } = useTaskExecution()
  const { conversations } = useConversationStore()
  const agent = activeAgentId ? AGENTS.find(a => a.id === activeAgentId) : null
  const agentMeta = activeAgentId ? AGENT_META[activeAgentId as AgentId] : null
  const hasConversation = activeConversationId && conversations[activeConversationId]?.messages?.length > 0
  const canSend = !!(activeAgentId && (text.trim() || imageUrl))

  const handleSend = async () => {
    if (!canSend) return
    const t = text.trim()
    setText('')
    const img = imageUrl
    setImageUrl(undefined)
    setImageName('')
    await submitMessage(t, img)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageUrl(URL.createObjectURL(file))
    setImageName(file.name)
    e.target.value = ''
  }

  const isDeep = mode === 'deep'

  return (
    <div style={{
      padding: '12px 16px 16px',
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--bg-base)',
      flexShrink: 0,
    }}>
      {/* Image preview */}
      {imageUrl && (
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 8 }}>
          <img src={imageUrl} alt={imageName}
            style={{ height: 64, borderRadius: 8, border: '1px solid var(--border-default)', objectFit: 'cover' }} />
          <button
            onClick={() => { setImageUrl(undefined); setImageName('') }}
            style={{
              position: 'absolute', top: -6, right: -6,
              width: 18, height: 18, borderRadius: '50%',
              background: '#F43F5E', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}
          >
            <X size={10} />
          </button>
        </div>
      )}

      {/* Input container */}
      <div style={{
        background: 'var(--bg-surface)',
        border: focused
          ? '1px solid var(--border-accent)'
          : '1px solid var(--border-default)',
        borderRadius: 12, padding: '10px 12px',
        transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        boxShadow: focused ? '0 0 0 3px var(--accent-glow-sm)' : 'none',
      }}>
        {/* Agent indicator row */}
        {agent && agentMeta && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8,
            paddingBottom: 8, borderBottom: '1px solid var(--border-subtle)',
          }}>
            <AgentIcon agentId={agent.id} size={11} style={{ color: agentMeta.color }} />
            <span style={{ fontSize: 11, color: agentMeta.color, fontWeight: 600 }}>{agent.name}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>·</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{hasConversation ? '继续对话' : '新任务'}</span>
          </div>
        )}

        {/* Textarea row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          {/* Upload */}
          <button
            onClick={() => fileInputRef.current?.click()}
            title="上传图片"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', padding: '2px', flexShrink: 0,
              display: 'flex', alignItems: 'center', borderRadius: 5,
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <ImagePlus size={16} />
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />

          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={!activeAgentId ? '请先从左侧选择一个智能体...' : hasConversation ? '输入追加要求...' : '给我布置任务吧...'}
            disabled={!activeAgentId}
            rows={1}
            style={{
              flex: 1, resize: 'none', background: 'none',
              border: 'none', outline: 'none',
              color: 'var(--text-primary)', fontSize: 13, lineHeight: 1.6,
              maxHeight: 120, overflowY: 'auto',
              fontFamily: 'inherit',
            }}
          />

          {/* Mode toggle */}
          <button
            onClick={() => setMode(mode === 'normal' ? 'deep' : 'normal')}
            title={isDeep ? '当前：深度模式' : '当前：普通模式'}
            style={{
              padding: '5px 10px', cursor: 'pointer', flexShrink: 0,
              background: isDeep ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: isDeep ? 'var(--accent-light)' : 'var(--text-muted)',
              fontSize: 11, fontWeight: 600, borderRadius: 6,
              border: `1px solid ${isDeep ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
              display: 'flex', alignItems: 'center', gap: 4,
              transition: 'all 0.15s',
              whiteSpace: 'nowrap',
            }}
          >
            <Zap size={10} />
            {isDeep ? '深度' : '普通'}
          </button>

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!canSend}
            style={{
              width: 34, height: 34, borderRadius: 9,
              background: canSend ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
              border: 'none', cursor: canSend ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: canSend ? '#fff' : 'var(--text-muted)', flexShrink: 0,
              transition: 'all 0.15s',
              boxShadow: canSend ? '0 0 12px var(--accent-glow)' : 'none',
            }}
            onMouseEnter={e => { if (canSend) e.currentTarget.style.background = 'var(--accent-light)' }}
            onMouseLeave={e => { if (canSend) e.currentTarget.style.background = 'var(--accent)' }}
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      {/* Hint */}
      <div style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
        Enter 发送 · Shift+Enter 换行
      </div>
    </div>
  )
}
