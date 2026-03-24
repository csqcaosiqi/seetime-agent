import { useState } from 'react'
import { X, ChevronRight, CheckCircle2, Clock } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { useTaskStore } from '../../store/useTaskStore'
import { StepTabBar } from '../canvas/StepTabBar'
import { StepContent } from '../canvas/StepContent'
import { useTaskExecution } from '../../hooks/useTaskExecution'

export function RightPanel() {
  const [advHovered, setAdvHovered] = useState(false)
  const { activeTaskId, hideCanvas } = useAppStore()
  const { getTask, setActiveStep } = useTaskStore()
  const { advanceStep } = useTaskExecution()
  const task = activeTaskId ? getTask(activeTaskId) : null

  if (!task) {
    return (
      <div style={{
        width: 420, minWidth: 420, height: '100vh',
        background: 'var(--bg-sidebar)',
        borderLeft: '1px solid var(--border-subtle)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-muted)', fontSize: 12, flexShrink: 0,
      }}>
        暂无画布内容
      </div>
    )
  }

  const isComplete = task.status === 'complete'
  const activeStep = task.steps[task.activeStepIndex - 1]
  const canAdvance = (() => {
    const currCompleted = task.steps[task.executingStepIndex - 1]?.status === 'complete'
    const hasMore = task.executingStepIndex < task.steps.length
    const nextNotStarted = task.steps[task.executingStepIndex]?.status === 'not-started'
    return currCompleted && hasMore && nextNotStarted
  })()

  return (
    <div style={{
      width: 420, minWidth: 420, height: '100vh',
      background: 'var(--bg-sidebar)',
      borderLeft: '1px solid var(--border-subtle)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 14px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-sidebar)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 10, color: 'var(--text-muted)', fontWeight: 600,
              letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4,
            }}>
              多模态画板
            </div>
            <div style={{
              fontSize: 14, fontWeight: 700, color: 'var(--text-primary)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              letterSpacing: '-0.01em',
            }}>
              {task.name}
            </div>
          </div>

          {/* Status badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0,
            fontSize: 10, padding: '4px 9px', borderRadius: 20, fontWeight: 600,
            background: isComplete ? 'var(--success-bg)' : 'var(--accent-glow-sm)',
            color: isComplete ? 'var(--success)' : 'var(--accent-light)',
            border: isComplete ? '1px solid rgba(34,197,94,0.25)' : '1px solid var(--border-accent)',
          }}>
            {isComplete
              ? <><CheckCircle2 size={10} /> 已完成</>
              : <><Clock size={10} style={{ animation: 'spin 4s linear infinite' }} /> 进行中</>
            }
          </div>

          <button
            onClick={hideCanvas}
            aria-label="关闭画板"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', padding: '2px', borderRadius: 5,
              display: 'flex', alignItems: 'center',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <X size={15} />
          </button>
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 10, height: 3, background: 'var(--border-subtle)', borderRadius: 2 }}>
          <div style={{
            height: '100%', borderRadius: 2,
            background: isComplete
              ? 'var(--success)'
              : 'linear-gradient(90deg, var(--accent) 0%, var(--accent-light) 100%)',
            width: `${Math.round((task.steps.filter(s => s.status === 'complete').length / task.steps.length) * 100)}%`,
            transition: 'width 0.4s ease',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
            {task.steps.filter(s => s.status === 'complete').length}/{task.steps.length} 步骤完成
          </span>
          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
            {Math.round((task.steps.filter(s => s.status === 'complete').length / task.steps.length) * 100)}%
          </span>
        </div>
      </div>

      {/* Step tabs */}
      <StepTabBar
        steps={task.steps}
        activeIndex={task.activeStepIndex}
        onSelect={(idx) => setActiveStep(task.id, idx)}
      />

      {/* Step content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {activeStep && <StepContent step={activeStep} taskId={task.id} />}
      </div>

      {/* Advance button */}
      {canAdvance && (
        <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-sidebar)', flexShrink: 0 }}>
          <button
            onClick={() => advanceStep(task.id)}
            onMouseEnter={() => setAdvHovered(true)}
            onMouseLeave={() => setAdvHovered(false)}
            style={{
              width: '100%', padding: '10px 0',
              background: advHovered
                ? 'linear-gradient(135deg, #5558E8 0%, #7C3AED 100%)'
                : 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none', borderRadius: 9,
              color: '#fff', fontSize: 13, fontWeight: 600,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              transition: 'all 0.15s ease',
              transform: advHovered ? 'translateY(-1px)' : 'none',
              boxShadow: advHovered ? '0 6px 20px rgba(99,102,241,0.4)' : '0 2px 10px rgba(99,102,241,0.2)',
              letterSpacing: '-0.01em',
            }}
          >
            前往下一步 <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
