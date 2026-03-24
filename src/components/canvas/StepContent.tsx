import type { TaskStep, StepResult } from '../../types/task'
import { Loader2 } from 'lucide-react'
import { FalconStep1, FalconStep2, FalconStep3, FalconStep4 } from './steps/FalconSteps'
import { TrackingStep1, TrackingStep2, TrackingStep3, TrackingStep4 } from './steps/TrackingSteps'
import { SurveillanceStep1, SurveillanceStep2, SurveillanceStep3, SurveillanceStep4 } from './steps/SurveillanceSteps'
import { useTaskStore } from '../../store/useTaskStore'

interface Props {
  step: TaskStep
  taskId: string
}

export function StepContent({ step, taskId }: Props) {
  const { updateStepResult } = useTaskStore()

  if (step.status === 'not-started') {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b949e', flexDirection: 'column', gap: 8 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid #30363d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: '#484f58' }}>{step.index}</div>
        <div style={{ fontSize: 12 }}>{step.shortLabel} 尚未开始</div>
      </div>
    )
  }

  if (step.status === 'in-progress' && !step.result) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b949e', flexDirection: 'column', gap: 10 }}>
        <Loader2 size={24} style={{ color: '#a78bfa', animation: 'spin 1s linear infinite' }} />
        <div style={{ fontSize: 12 }}>正在执行 {step.shortLabel}...</div>
      </div>
    )
  }

  if (!step.result) return null

  const onUpdate = (patch: Partial<StepResult>) => {
    updateStepResult(taskId, step.index, patch)
  }

  const r = step.result
  switch (r.kind) {
    case 'falcon-step1': return <FalconStep1 result={r} onUpdate={onUpdate as any} />
    case 'falcon-step2': return <FalconStep2 result={r} onUpdate={onUpdate as any} />
    case 'falcon-step3': return <FalconStep3 result={r} onUpdate={onUpdate as any} />
    case 'falcon-step4': return <FalconStep4 result={r} />
    case 'tracking-step1': return <TrackingStep1 result={r} onUpdate={onUpdate as any} />
    case 'tracking-step2': return <TrackingStep2 result={r} onUpdate={onUpdate as any} />
    case 'tracking-step3': return <TrackingStep3 result={r} onUpdate={onUpdate as any} />
    case 'tracking-step4': return <TrackingStep4 result={r} />
    case 'surveillance-step1': return <SurveillanceStep1 result={r} onUpdate={onUpdate as any} />
    case 'surveillance-step2': return <SurveillanceStep2 result={r} onUpdate={onUpdate as any} />
    case 'surveillance-step3': return <SurveillanceStep3 result={r} onUpdate={onUpdate as any} />
    case 'surveillance-step4': return <SurveillanceStep4 result={r} />
    default: return null
  }
}
