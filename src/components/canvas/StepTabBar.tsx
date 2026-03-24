import { Check, Loader2 } from 'lucide-react'
import type { TaskStep } from '../../types/task'

interface Props {
  steps: TaskStep[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function StepTabBar({ steps, activeIndex, onSelect }: Props) {
  return (
    <div style={{
      display: 'flex',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--bg-sidebar)',
      overflowX: 'auto', flexShrink: 0,
      padding: '0 12px',
    }}>
      {steps.map((step, i) => {
        const isActive = step.index === activeIndex
        const isComplete = step.status === 'complete'
        const isRunning = step.status === 'in-progress'
        const canClick = isComplete || isRunning
        const isPending = step.status === 'not-started'

        return (
          <button
            key={step.index}
            onClick={() => canClick && onSelect(step.index)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '10px 12px', border: 'none',
              cursor: canClick ? 'pointer' : 'default',
              background: 'transparent', whiteSpace: 'nowrap', flexShrink: 0,
              color: isActive
                ? 'var(--text-primary)'
                : isComplete
                  ? 'var(--text-secondary)'
                  : 'var(--text-muted)',
              fontSize: 11, fontWeight: isActive ? 600 : 400,
              borderBottom: isActive
                ? '2px solid var(--accent)'
                : '2px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            {/* Step number / status icon */}
            <div style={{
              width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: isComplete
                ? 'var(--success-bg)'
                : isRunning
                  ? 'var(--accent-glow-sm)'
                  : isActive
                    ? 'rgba(255,255,255,0.08)'
                    : 'transparent',
              border: isComplete
                ? '1px solid rgba(34,197,94,0.3)'
                : isRunning
                  ? '1px solid var(--border-accent)'
                  : isPending
                    ? '1px solid var(--border-subtle)'
                    : '1px solid var(--border-default)',
            }}>
              {isComplete ? (
                <Check size={10} style={{ color: 'var(--success)' }} />
              ) : isRunning ? (
                <Loader2 size={10} style={{ color: 'var(--accent-light)', animation: 'spin 1s linear infinite' }} />
              ) : (
                <span style={{ fontSize: 9, fontWeight: 700, color: isActive ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                  {i + 1}
                </span>
              )}
            </div>
            <span>{step.shortLabel}</span>
          </button>
        )
      })}
    </div>
  )
}
