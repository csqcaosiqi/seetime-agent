export type AgentId = 'falcon' | 'tracking' | 'surveillance'

export interface AgentStepDef {
  index: number
  id: string
  shortLabel: string
  label: string
}

export interface AgentDef {
  id: AgentId
  name: string
  fullName: string
  icon: string
  description: string
  greeting: string
  steps: AgentStepDef[]
}
