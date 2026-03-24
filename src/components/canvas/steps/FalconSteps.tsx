import { useState } from 'react'
import { Edit3, Check, X } from 'lucide-react'
import type {
  FalconStep1Result, FalconStep2Result,
  FalconStep3Result, FalconStep4Result,
} from '../../../types/task'

// ===== STEP 1 =====
export function FalconStep1({ result, onUpdate }: { result: FalconStep1Result; onUpdate: (p: Partial<FalconStep1Result>) => void }) {
  const [editing, setEditing] = useState(false)
  const [plate, setPlate] = useState(result.plateNumber)

  const toggleFeature = (id: string) => {
    onUpdate({ features: result.features.map(f => f.id === id ? { ...f, selected: !f.selected } : f) })
  }

  return (
    <div style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>目标特征确认</span>
        <button onClick={() => setEditing(e => !e)} style={{ background: 'none', border: '1px solid #30363d', cursor: 'pointer', color: '#8b949e', padding: '3px 8px', borderRadius: 5, fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Edit3 size={11} /> {editing ? '完成' : '编辑'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <img src={result.imageUrl} alt="目标车辆" style={{ width: 140, height: 100, objectFit: 'cover', borderRadius: 8, border: '1px solid #30363d', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
            {[
              { label: '车辆类型', value: result.vehicleType },
              { label: '车身颜色', value: result.color },
            ].map(item => (
              <div key={item.label} style={{ background: '#21262d', borderRadius: 6, padding: '6px 8px' }}>
                <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: '#e6edf3', fontWeight: 500 }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#21262d', borderRadius: 6, padding: '6px 8px', marginBottom: 10 }}>
            <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 2 }}>车牌号码</div>
            {editing ? (
              <input value={plate} onChange={e => setPlate(e.target.value)} onBlur={() => onUpdate({ plateNumber: plate })}
                style={{ background: 'transparent', border: 'none', outline: 'none', color: '#e6edf3', fontSize: 12, fontWeight: 600, width: '100%' }} />
            ) : (
              <div style={{ fontSize: 12, color: '#f59e0b', fontWeight: 700 }}>{result.plateNumber}</div>
            )}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 6 }}>特征标签</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {result.features.map(f => (
            <button key={f.id} onClick={() => editing && toggleFeature(f.id)}
              style={{
                padding: '4px 10px', borderRadius: 14, border: `1px solid ${f.selected ? '#6366f1' : '#30363d'}`,
                background: f.selected ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: f.selected ? '#a78bfa' : '#8b949e',
                fontSize: 11, cursor: editing ? 'pointer' : 'default',
              }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ===== STEP 2 =====
export function FalconStep2({ result, onUpdate }: { result: FalconStep2Result; onUpdate: (p: Partial<FalconStep2Result>) => void }) {
  const toggleCamera = (cameraId: string) => {
    onUpdate({ cameras: result.cameras.map(c => c.cameraId === cameraId ? { ...c, excluded: !c.excluded } : c) })
  }
  const activeCount = result.cameras.filter(c => !c.excluded).length

  return (
    <div style={{ padding: '16px' }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>查找范围确认</span>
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

      <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 6 }}>
        摄像头范围（{activeCount}/{result.cameras.length} 已选）
        <span style={{ fontSize: 10, marginLeft: 8, color: '#6366f1' }}>点击可排除</span>
      </div>

      <div style={{ maxHeight: 280, overflowY: 'auto' }}>
        {result.cameras.map(cam => (
          <div key={cam.cameraId}
            onClick={() => toggleCamera(cam.cameraId)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px',
              borderRadius: 6, marginBottom: 4, cursor: 'pointer',
              background: cam.excluded ? 'transparent' : '#21262d',
              border: `1px solid ${cam.excluded ? '#30363d' : '#30363d'}`,
              opacity: cam.excluded ? 0.45 : 1, transition: 'all 0.15s',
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
              <div style={{ fontSize: 11, color: '#c9d1d9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {cam.name}
              </div>
              <div style={{ fontSize: 10, color: '#8b949e' }}>{cam.cameraId}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===== STEP 3 =====
export function FalconStep3({ result, onUpdate }: { result: FalconStep3Result; onUpdate: (p: Partial<FalconStep3Result>) => void }) {
  const toggleMatch = (id: string) => {
    onUpdate({ matches: result.matches.map(m => m.id === id ? { ...m, excluded: !m.excluded } : m) })
  }
  const validCount = result.matches.filter(m => !m.excluded).length

  return (
    <div style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>图片筛选</span>
        <span style={{ fontSize: 11, color: '#8b949e' }}>有效匹配 {validCount}/{result.matches.length}</span>
      </div>

      {/* Target ref */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, padding: '8px', background: '#21262d', borderRadius: 8 }}>
        <img src={result.targetImageUrl} style={{ width: 48, height: 36, objectFit: 'cover', borderRadius: 4, border: '2px solid #6366f1' }} />
        <div>
          <div style={{ fontSize: 10, color: '#8b949e' }}>目标参考图</div>
          <div style={{ fontSize: 11, color: '#a78bfa' }}>以此特征进行比对</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, maxHeight: 340, overflowY: 'auto' }}>
        {result.matches.map(match => (
          <div key={match.id}
            onClick={() => toggleMatch(match.id)}
            style={{
              borderRadius: 8, border: `1px solid ${match.excluded ? '#30363d' : getConfidenceColor(match.confidence) + '60'}`,
              overflow: 'hidden', cursor: 'pointer',
              opacity: match.excluded ? 0.4 : 1, transition: 'all 0.15s',
              background: '#161b22',
            }}>
            <div style={{ position: 'relative' }}>
              <img src={match.imageUrl} alt="" style={{ width: '100%', height: 90, objectFit: 'cover', display: 'block' }} />
              <div style={{
                position: 'absolute', top: 4, right: 4,
                padding: '1px 6px', borderRadius: 9,
                background: getConfidenceColor(match.confidence) + 'cc',
                fontSize: 10, color: '#fff', fontWeight: 700,
              }}>
                {match.confidence}%
              </div>
              {match.excluded && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(0,0,0,0.5)',
                }}>
                  <X size={20} style={{ color: '#f85149' }} />
                </div>
              )}
            </div>
            <div style={{ padding: '5px 7px' }}>
              <div style={{ fontSize: 10, color: '#c9d1d9', fontWeight: 500 }}>{match.timestamp}</div>
              <div style={{ fontSize: 10, color: '#8b949e', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {match.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function getConfidenceColor(c: number): string {
  if (c >= 80) return '#3fb950'
  if (c >= 60) return '#d29922'
  return '#f85149'
}

// ===== STEP 4 =====
export function FalconStep4({ result }: { result: FalconStep4Result }) {
  return (
    <div style={{ padding: '16px' }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#e6edf3' }}>轨迹整合与位置预测</span>
      </div>

      <div style={{ padding: '10px 12px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, marginBottom: 14, fontSize: 12, color: '#c9d1d9', lineHeight: 1.7 }}>
        {result.summary}
      </div>

      <div style={{ fontSize: 11, color: '#8b949e', marginBottom: 8 }}>时序轨迹记录</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 300, overflowY: 'auto' }}>
        {result.trajectoryRecords.map((rec, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '8px', background: '#161b22', border: '1px solid #30363d', borderRadius: 8 }}>
            <img src={rec.imageUrl} style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 5, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span style={{
                  fontSize: 10, padding: '1px 6px', borderRadius: 9,
                  background: rec.behavior.includes('停') ? 'rgba(210,153,34,0.15)' : 'rgba(63,185,80,0.15)',
                  color: rec.behavior.includes('停') ? '#d29922' : '#3fb950',
                }}>
                  {rec.behavior}
                </span>
                <span style={{ fontSize: 10, color: '#8b949e' }}>{rec.timestamp}</span>
              </div>
              <div style={{ fontSize: 11, color: '#c9d1d9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {rec.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
