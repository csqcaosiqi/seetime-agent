import { useState } from 'react'
import { Check, X, Edit3 } from 'lucide-react'
import type {
  TrackingStep1Result, TrackingStep2Result,
  TrackingStep3Result, TrackingStep4Result,
} from '../../../types/task'

export function TrackingStep1({ result, onUpdate }: { result: TrackingStep1Result; onUpdate: (p: Partial<TrackingStep1Result>) => void }) {
  const [editing, setEditing] = useState(false)
  const toggleFeature = (id: string) =>
    onUpdate({ features: result.features.map(f => f.id === id ? { ...f, selected: !f.selected } : f) })

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>人像特征提取</span>
        <button onClick={() => setEditing(e => !e)} style={{ background: 'none', border: '1px solid #30363d', cursor: 'pointer', color: '#8b949e', padding: '3px 8px', borderRadius: 5, fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Edit3 size={11} /> {editing ? '完成' : '编辑'}
        </button>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        <img src={result.imageUrl} alt="目标人员" style={{ width: 90, height: 120, objectFit: 'cover', borderRadius: 8, border: '1px solid #30363d', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          {[
            { label: '性别', value: result.gender },
            { label: '年龄', value: result.age },
            { label: '身高', value: result.height },
          ].map(item => (
            <div key={item.label} style={{ background: '#21262d', borderRadius: 6, padding: '5px 8px', marginBottom: 6 }}>
              <div style={{ fontSize: 10, color: '#8b949e' }}>{item.label}</div>
              <div style={{ fontSize: 12, color: '#e6edf3' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 10, background: '#21262d', borderRadius: 6, padding: '6px 8px' }}>
        <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 2 }}>服装描述</div>
        <div style={{ fontSize: 12, color: '#e6edf3' }}>{result.clothing}</div>
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 6 }}>特征标签</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {result.features.map(f => (
            <button key={f.id} onClick={() => editing && toggleFeature(f.id)}
              style={{
                padding: '4px 10px', borderRadius: 14, border: `1px solid ${f.selected ? '#6366f1' : '#30363d'}`,
                background: f.selected ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: f.selected ? '#a78bfa' : '#8b949e', fontSize: 11,
                cursor: editing ? 'pointer' : 'default',
              }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TrackingStep2({ result, onUpdate }: { result: TrackingStep2Result; onUpdate: (p: Partial<TrackingStep2Result>) => void }) {
  const toggleCamera = (cameraId: string) =>
    onUpdate({ cameras: result.cameras.map(c => c.cameraId === cameraId ? { ...c, excluded: !c.excluded } : c) })

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>人员比对</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        <div style={{ background: '#21262d', borderRadius: 6, padding: '6px 10px' }}>
          <div style={{ fontSize: 10, color: '#8b949e' }}>开始时间</div>
          <div style={{ fontSize: 11, color: '#e6edf3', marginTop: 2 }}>{result.timeRangeStart}</div>
        </div>
        <div style={{ background: '#21262d', borderRadius: 6, padding: '6px 10px' }}>
          <div style={{ fontSize: 10, color: '#8b949e' }}>结束时间</div>
          <div style={{ fontSize: 11, color: '#e6edf3', marginTop: 2 }}>{result.timeRangeEnd}</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 8 }}>
        比对摄像头（{result.cameras.filter(c => !c.excluded).length}/{result.cameras.length}）
        <span style={{ fontSize: 10, marginLeft: 8, color: '#6366f1' }}>点击可排除</span>
      </div>
      {result.cameras.map(cam => (
        <div key={cam.cameraId} onClick={() => toggleCamera(cam.cameraId)}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px',
            borderRadius: 6, marginBottom: 3, cursor: 'pointer',
            background: cam.excluded ? 'transparent' : '#21262d',
            border: `1px solid ${cam.excluded ? '#30363d' : 'transparent'}`,
            opacity: cam.excluded ? 0.45 : 1,
          }}>
          <div style={{
            width: 16, height: 16, borderRadius: 3,
            background: cam.excluded ? 'transparent' : '#6366f1',
            border: `1px solid ${cam.excluded ? '#30363d' : '#6366f1'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {!cam.excluded && <Check size={10} style={{ color: '#fff' }} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: '#c9d1d9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cam.name}</div>
            <div style={{ fontSize: 10, color: '#8b949e' }}>{cam.cameraId}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function getColor(c: number) { return c >= 80 ? '#3fb950' : c >= 60 ? '#d29922' : '#f85149' }

export function TrackingStep3({ result, onUpdate }: { result: TrackingStep3Result; onUpdate: (p: Partial<TrackingStep3Result>) => void }) {
  const toggleMatch = (id: string) =>
    onUpdate({ matches: result.matches.map(m => m.id === id ? { ...m, excluded: !m.excluded } : m) })

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>轨迹还原</span>
        <span style={{ fontSize: 11, color: '#8b949e' }}>有效 {result.matches.filter(m => !m.excluded).length}/{result.matches.length}</span>
      </div>
      <div style={{ padding: '8px 10px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 7, marginBottom: 12, fontSize: 12, color: '#c9d1d9', lineHeight: 1.6 }}>
        {result.summary}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {result.matches.map(m => (
          <div key={m.id} onClick={() => toggleMatch(m.id)}
            style={{
              borderRadius: 8, border: `1px solid ${m.excluded ? '#30363d' : getColor(m.confidence) + '60'}`,
              overflow: 'hidden', cursor: 'pointer', opacity: m.excluded ? 0.4 : 1,
              background: '#161b22',
            }}>
            <div style={{ position: 'relative' }}>
              <img src={m.imageUrl} style={{ width: '100%', height: 80, objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: 4, right: 4, padding: '1px 6px', borderRadius: 9, background: getColor(m.confidence) + 'cc', fontSize: 10, color: '#fff', fontWeight: 700 }}>
                {m.confidence}%
              </div>
              {m.excluded && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)' }}>
                  <X size={16} style={{ color: '#f85149' }} />
                </div>
              )}
            </div>
            <div style={{ padding: '5px 7px' }}>
              <div style={{ fontSize: 10, color: '#c9d1d9', fontWeight: 500 }}>{m.timestamp}</div>
              <div style={{ fontSize: 10, color: '#8b949e', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.location}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function TrackingStep4({ result }: { result: TrackingStep4Result }) {
  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>关联分析</span>
      </div>
      <div style={{ padding: '10px 12px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, marginBottom: 14, fontSize: 12, color: '#c9d1d9', lineHeight: 1.7 }}>
        {result.summary}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {result.associations.map(a => (
          <div key={a.label} style={{ display: 'flex', gap: 10, padding: '8px 10px', background: '#21262d', borderRadius: 6 }}>
            <div style={{ fontSize: 11, color: '#8b949e', width: 80, flexShrink: 0 }}>{a.label}</div>
            <div style={{ fontSize: 11, color: '#c9d1d9', flex: 1 }}>{a.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
