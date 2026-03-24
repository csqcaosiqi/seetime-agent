import { useState } from 'react'
import { Plus, MessageSquare, ClipboardList, Search, ChevronRight, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { useConversationStore } from '../../store/useConversationStore'
import { useTaskStore } from '../../store/useTaskStore'
import { AGENTS } from '../../data/agents'
import { AgentIcon } from '../AgentIcon'
import type { AgentId } from '../../types/agent'
import { formatDate } from '../../lib/utils'

const AGENT_META: Record<AgentId, { color: string; bg: string; borderColor: string }> = {
  falcon:       { color: 'var(--agent-falcon)',       bg: 'var(--agent-falcon-bg)',       borderColor: '#F59E0B' },
  tracking:     { color: 'var(--agent-tracking)',     bg: 'var(--agent-tracking-bg)',     borderColor: '#818CF8' },
  surveillance: { color: 'var(--agent-surveillance)', bg: 'var(--agent-surveillance-bg)', borderColor: '#10B981' },
}

export function LeftPanel() {
  const [collapsed, setCollapsed] = useState(false)
  const { activeAgentId, activeConversationId, sidebarTab, selectAgent, setActiveConversation, showCanvas, reset, setSidebarTab } = useAppStore()
  const { getConversationList, searchQuery, setSearchQuery } = useConversationStore()
  const { tasks } = useTaskStore()
  const conversations = getConversationList()
  const allTasks = Object.values(tasks).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const handleSelectAgent = (id: AgentId) => {
    selectAgent(id)
    reset()
    const { createConversation } = useConversationStore.getState()
    createConversation(id, '新对话')
    const newId = Object.keys(useConversationStore.getState().conversations)[0]
    setActiveConversation(newId)
  }

  const handleOpenConversation = (id: string) => {
    setActiveConversation(id)
    const conv = useConversationStore.getState().conversations[id]
    if (conv) selectAgent(conv.agentId)
    useAppStore.getState().hideCanvas()
  }

  const handleOpenTask = (taskId: string) => {
    const task = useTaskStore.getState().getTask(taskId)
    if (!task) return
    setActiveConversation(task.conversationId)
    selectAgent(task.agentId)
    showCanvas(taskId)
  }

  return (
    <div style={{
      width: collapsed ? 52 : 248,
      minWidth: collapsed ? 52 : 248,
      height: '100vh',
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1), min-width 0.22s cubic-bezier(0.4,0,0.2,1)',
      flexShrink: 0,
    }}>

      {/* ── Header ── */}
      <div style={{ padding: '14px 10px 10px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: collapsed ? 0 : 10 }}>
          {/* Logo mark */}
          <div style={{
            width: 30, height: 30, borderRadius: 8, flexShrink: 0,
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 800, color: '#fff',
            boxShadow: '0 0 16px rgba(99,102,241,0.35)',
          }}>S</div>

          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>SeeTime Agent</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.05em', marginTop: 1 }}>INTELLIGENCE PLATFORM</div>
            </div>
          )}

          <button
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? '展开侧边栏' : '收起侧边栏'}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', padding: 4, borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'color 0.15s',
              flexShrink: 0,
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
          </button>
        </div>

        {/* New conversation button */}
        {!collapsed ? (
          <button
            onClick={() => reset()}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              padding: '7px 12px', borderRadius: 7,
              background: 'var(--accent)', border: 'none', cursor: 'pointer',
              color: '#fff', fontSize: 12, fontWeight: 600,
              transition: 'background 0.15s, box-shadow 0.15s',
              boxShadow: '0 0 0 0 var(--accent-glow)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--accent-light)'
              e.currentTarget.style.boxShadow = '0 0 16px var(--accent-glow)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--accent)'
              e.currentTarget.style.boxShadow = '0 0 0 0 var(--accent-glow)'
            }}
          >
            <Plus size={13} /> 新对话
          </button>
        ) : (
          <button
            onClick={() => reset()}
            title="新对话"
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '7px 0', background: 'rgba(99,102,241,0.12)', border: 'none',
              borderRadius: 7, cursor: 'pointer', color: 'var(--accent-light)',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.12)')}
          >
            <Plus size={15} />
          </button>
        )}
      </div>

      {/* ── Agents ── */}
      {collapsed ? (
        <div style={{ padding: '8px 6px', display: 'flex', flexDirection: 'column', gap: 3, borderBottom: '1px solid var(--border-subtle)' }}>
          {AGENTS.map(agent => {
            const meta = AGENT_META[agent.id as AgentId]
            const isActive = activeAgentId === agent.id
            return (
              <button
                key={agent.id}
                onClick={() => handleSelectAgent(agent.id as AgentId)}
                title={agent.name}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '8px 0', background: isActive ? meta.bg : 'none', border: 'none',
                  borderRadius: 7, cursor: 'pointer',
                  borderLeft: isActive ? `2px solid ${meta.borderColor}` : '2px solid transparent',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'none' }}
              >
                <AgentIcon agentId={agent.id} size={16} colored={isActive} />
              </button>
            )
          })}
        </div>
      ) : (
        <div style={{ padding: '10px 8px 8px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', padding: '0 4px 7px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            智能体
          </div>
          {AGENTS.map(agent => {
            const meta = AGENT_META[agent.id as AgentId]
            const isActive = activeAgentId === agent.id
            return (
              <AgentCard
                key={agent.id}
                agent={agent}
                meta={meta}
                isActive={isActive}
                onSelect={() => handleSelectAgent(agent.id as AgentId)}
              />
            )
          })}
        </div>
      )}

      {/* ── Tabs + Search + List ── */}
      {!collapsed && (
        <>
          {/* Tab switcher */}
          <div style={{ padding: '8px 8px 0', flexShrink: 0 }}>
            <div style={{
              display: 'flex', background: 'rgba(255,255,255,0.04)',
              borderRadius: 7, padding: 3, border: '1px solid var(--border-subtle)',
            }}>
              {(['conversations', 'tasks'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setSidebarTab(tab)}
                  style={{
                    flex: 1, padding: '5px 0', border: 'none', cursor: 'pointer', borderRadius: 5,
                    background: sidebarTab === tab ? 'var(--bg-active)' : 'transparent',
                    color: sidebarTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: 11, fontWeight: 600,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                    transition: 'all 0.15s',
                  }}
                >
                  {tab === 'conversations'
                    ? <><MessageSquare size={10} />对话</>
                    : <><ClipboardList size={10} />任务</>
                  }
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div style={{ padding: '7px 8px 5px', flexShrink: 0 }}>
            <div style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 7, border: '1px solid var(--border-subtle)',
              display: 'flex', alignItems: 'center',
            }}>
              <Search size={11} style={{ position: 'absolute', left: 8, color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={sidebarTab === 'conversations' ? '搜索对话...' : '搜索任务...'}
                style={{
                  width: '100%', padding: '6px 8px 6px 26px',
                  background: 'none', border: 'none', outline: 'none',
                  color: 'var(--text-primary)', fontSize: 11,
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '2px 6px 8px' }}>
            {sidebarTab === 'conversations' ? (
              conversations.length === 0 ? (
                <EmptyListHint text="暂无对话记录" />
              ) : (
                conversations.map(conv => {
                  const isActive = activeConversationId === conv.id
                  return (
                    <button
                      key={conv.id}
                      onClick={() => handleOpenConversation(conv.id)}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'flex-start', gap: 9,
                        padding: '8px 8px', borderRadius: 7, border: 'none', cursor: 'pointer',
                        background: isActive ? 'var(--bg-active)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontSize: 12, textAlign: 'left',
                        transition: 'background 0.15s',
                        borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                        marginBottom: 1,
                      }}
                      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)' }}
                      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                    >
                      <div style={{ marginTop: 1, flexShrink: 0 }}>
                        <AgentIcon agentId={conv.agentId} size={12} colored={isActive} style={{ color: isActive ? undefined : 'var(--text-muted)' }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.4, fontSize: 12 }}>
                          {conv.title}
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                          {formatDate(conv.lastMessageAt)}
                        </div>
                      </div>
                    </button>
                  )
                })
              )
            ) : (
              allTasks.length === 0 ? (
                <EmptyListHint text="暂无任务记录" />
              ) : (
                allTasks.map(task => (
                  <button
                    key={task.id}
                    onClick={() => handleOpenTask(task.id)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'flex-start', gap: 9,
                      padding: '8px 8px', borderRadius: 7, border: 'none', cursor: 'pointer',
                      background: 'transparent', color: 'var(--text-secondary)', fontSize: 12, textAlign: 'left',
                      transition: 'background 0.15s', marginBottom: 1,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                        <span style={{
                          fontSize: 10, padding: '1px 6px', borderRadius: 8,
                          background: task.status === 'complete' ? 'var(--success-bg)' : 'var(--accent-glow-sm)',
                          color: task.status === 'complete' ? 'var(--success)' : 'var(--accent-light)',
                          fontWeight: 500,
                        }}>
                          {task.status === 'complete' ? '已完成' : '进行中'}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{formatDate(task.createdAt)}</span>
                      </div>
                    </div>
                    <ChevronRight size={11} style={{ color: 'var(--text-muted)', marginTop: 2, flexShrink: 0 }} />
                  </button>
                ))
              )
            )}
          </div>
        </>
      )}
    </div>
  )
}

function AgentCard({ agent, meta, isActive, onSelect }: {
  agent: typeof AGENTS[0]
  meta: { color: string; bg: string; borderColor: string }
  isActive: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 10,
        padding: '9px 8px', borderRadius: 8, border: 'none', cursor: 'pointer',
        background: isActive ? meta.bg : 'transparent',
        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        fontSize: 13, textAlign: 'left',
        borderLeft: `2px solid ${isActive ? meta.borderColor : 'transparent'}`,
        transition: 'all 0.15s',
        marginBottom: 2,
      }}
      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)' }}
      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
    >
      {/* Icon container */}
      <div style={{
        width: 30, height: 30, borderRadius: 7, flexShrink: 0,
        background: isActive ? meta.bg : 'rgba(255,255,255,0.04)',
        border: `1px solid ${isActive ? meta.borderColor + '44' : 'var(--border-subtle)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s',
      }}>
        <AgentIcon agentId={agent.id} size={14} style={{ color: isActive ? meta.color : 'var(--text-muted)' }} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 12, letterSpacing: '-0.01em' }}>{agent.name}</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 1 }}>
          {agent.description}
        </div>
      </div>

      {isActive && (
        <ChevronRight size={12} style={{ color: meta.color, flexShrink: 0 }} />
      )}
    </button>
  )
}

function EmptyListHint({ text }: { text: string }) {
  return (
    <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 11, padding: '20px 8px' }}>
      {text}
    </div>
  )
}
