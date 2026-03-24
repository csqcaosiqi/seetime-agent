import type {
  SurveillanceStep1Result, SurveillanceStep2Result,
  SurveillanceStep3Result, SurveillanceStep4Result,
} from '../../../types/task'

export function SurveillanceStep1({ result, onUpdate }: { result: SurveillanceStep1Result; onUpdate: (p: Partial<SurveillanceStep1Result>) => void }) {
  const toggleFeature = (id: string) =>
    onUpdate({ features: result.features.map(f => f.id === id ? { ...f, selected: !f.selected } : f) })

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>目标定义</span>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        <img src={result.imageUrl} style={{ width: 90, height: 110, objectFit: 'cover', borderRadius: 8, border: '1px solid #30363d', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          {[{ label: '目标代号', value: result.targetName }, { label: '目标类型', value: result.targetType }].map(item => (
            <div key={item.label} style={{ background: '#21262d', borderRadius: 6, padding: '5px 8px', marginBottom: 6 }}>
              <div style={{ fontSize: 10, color: '#8b949e' }}>{item.label}</div>
              <div style={{ fontSize: 12, color: '#e6edf3' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 6 }}>识别特征</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {result.features.map(f => (
            <button key={f.id} onClick={() => toggleFeature(f.id)}
              style={{
                padding: '4px 10px', borderRadius: 14, border: `1px solid ${f.selected ? '#10b981' : '#30363d'}`,
                background: f.selected ? 'rgba(16,185,129,0.12)' : 'transparent',
                color: f.selected ? '#10b981' : '#8b949e', fontSize: 11, cursor: 'pointer',
              }}>{f.label}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SurveillanceStep2({ result, onUpdate }: { result: SurveillanceStep2Result; onUpdate: (p: Partial<SurveillanceStep2Result>) => void }) {
  const toggle = (name: string) =>
    onUpdate({ areas: result.areas.map(a => a.name === name ? { ...a, enabled: !a.enabled } : a) })
  void result.areas.filter(a => a.enabled).length

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>布控范围设置</span>
        <span style={{ fontSize: 12, color: '#10b981' }}>覆盖摄像头 {result.areas.filter(a => a.enabled).reduce((sum, a) => sum + a.cameraCount, 0)} 路</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {result.areas.map(area => (
          <div key={area.name} onClick={() => toggle(area.name)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              background: area.enabled ? '#21262d' : 'transparent',
              border: `1px solid ${area.enabled ? '#10b981' + '40' : '#30363d'}`,
              borderRadius: 8, cursor: 'pointer', transition: 'all 0.15s',
            }}>
            <div style={{
              width: 18, height: 18, borderRadius: 4,
              background: area.enabled ? '#10b981' : 'transparent',
              border: `1px solid ${area.enabled ? '#10b981' : '#30363d'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              {area.enabled && <span style={{ color: '#fff', fontSize: 11 }}>✓</span>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: area.enabled ? '#e6edf3' : '#8b949e' }}>{area.name}</div>
            </div>
            <div style={{ fontSize: 11, color: '#8b949e' }}>{area.cameraCount} 路</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SurveillanceStep3({ result, onUpdate }: { result: SurveillanceStep3Result; onUpdate: (p: Partial<SurveillanceStep3Result>) => void }) {
  const toggle = (label: string) =>
    onUpdate({ triggerConditions: result.triggerConditions.map(c => c.label === label ? { ...c, enabled: !c.enabled } : c) })

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>规则配置</span>
      </div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 6 }}>触发条件</div>
        {result.triggerConditions.map(cond => (
          <div key={cond.label} onClick={() => toggle(cond.label)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px',
              borderRadius: 6, marginBottom: 3, cursor: 'pointer',
              background: cond.enabled ? '#21262d' : 'transparent',
            }}>
            <div style={{
              width: 16, height: 16, borderRadius: 4,
              background: cond.enabled ? '#6366f1' : 'transparent',
              border: `1px solid ${cond.enabled ? '#6366f1' : '#30363d'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              {cond.enabled && <span style={{ color: '#fff', fontSize: 10 }}>✓</span>}
            </div>
            <span style={{ fontSize: 12, color: cond.enabled ? '#c9d1d9' : '#8b949e' }}>{cond.label}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#21262d', borderRadius: 6, padding: '8px 10px', marginBottom: 8 }}>
        <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 2 }}>预警级别</div>
        <div style={{ fontSize: 13, color: '#f85149', fontWeight: 600 }}>{result.alertLevel}</div>
      </div>
      <div style={{ background: '#21262d', borderRadius: 6, padding: '8px 10px' }}>
        <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 4 }}>通知对象</div>
        {result.notifyTargets.map(t => (
          <div key={t} style={{ fontSize: 11, color: '#c9d1d9', padding: '2px 0' }}>· {t}</div>
        ))}
      </div>
    </div>
  )
}

export function SurveillanceStep4({ result }: { result: SurveillanceStep4Result }) {
  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 14 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>布控下发</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          border: '3px solid #10b981',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28,
        }}>✓</div>
      </div>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#3fb950', marginBottom: 4 }}>布控任务已激活</div>
        <div style={{ fontSize: 11, color: '#8b949e' }}>实时监控已开启，命中目标将立即推送预警</div>
      </div>
      {[
        { label: '任务编号', value: result.taskId },
        { label: '激活时间', value: result.deployedAt },
        { label: '覆盖摄像头', value: `${result.coverageCameras} 路` },
        { label: '预警响应', value: result.estimatedResponseTime },
        { label: '当前状态', value: result.status },
      ].map(item => (
        <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #21262d' }}>
          <span style={{ fontSize: 11, color: '#8b949e' }}>{item.label}</span>
          <span style={{ fontSize: 11, color: '#c9d1d9', fontWeight: 500 }}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}
