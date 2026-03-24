import { Crosshair, ScanSearch, ShieldAlert, MessageSquare } from 'lucide-react'
import type { AgentId } from '../types/agent'

const ICON_MAP: Record<AgentId, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  falcon: Crosshair,
  tracking: ScanSearch,
  surveillance: ShieldAlert,
}

const COLOR_MAP: Record<AgentId, string> = {
  falcon: '#f59e0b',
  tracking: '#6366f1',
  surveillance: '#10b981',
}

interface Props {
  agentId: AgentId | string | null | undefined
  size?: number
  colored?: boolean
  style?: React.CSSProperties
}

export function AgentIcon({ agentId, size = 16, colored = false, style }: Props) {
  if (!agentId || !(agentId in ICON_MAP)) {
    return <MessageSquare size={size} style={style} />
  }
  const Icon = ICON_MAP[agentId as AgentId]
  const color = colored ? COLOR_MAP[agentId as AgentId] : undefined
  return <Icon size={size} style={{ color, ...style }} />
}
