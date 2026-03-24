import type { AgentId } from './agent'

export type StepStatus = 'not-started' | 'in-progress' | 'complete'

// ===== Falcon Step Results =====
export interface FeatureTag {
  id: string
  label: string
  category: 'type' | 'color' | 'plate' | 'feature'
  selected: boolean
}

export interface FalconStep1Result {
  kind: 'falcon-step1'
  imageUrl: string
  vehicleType: string
  color: string
  plateNumber: string
  features: FeatureTag[]
}

export interface CameraRecord {
  index: number
  name: string
  location: string
  cameraId: string
  excluded: boolean
}

export interface FalconStep2Result {
  kind: 'falcon-step2'
  timeRangeStart: string
  timeRangeEnd: string
  cameras: CameraRecord[]
}

export interface ImageMatch {
  id: string
  imageUrl: string
  confidence: number
  timestamp: string
  location: string
  cameraId: string
  excluded: boolean
}

export interface FalconStep3Result {
  kind: 'falcon-step3'
  targetImageUrl: string
  matches: ImageMatch[]
}

export interface TrajectoryRecord {
  behavior: string
  timestamp: string
  location: string
  imageUrl: string
}

export interface FalconStep4Result {
  kind: 'falcon-step4'
  summary: string
  trajectoryRecords: TrajectoryRecord[]
}

// ===== Tracking Step Results =====
export interface TrackingStep1Result {
  kind: 'tracking-step1'
  imageUrl: string
  gender: string
  age: string
  height: string
  clothing: string
  features: FeatureTag[]
}

export interface TrackingStep2Result {
  kind: 'tracking-step2'
  timeRangeStart: string
  timeRangeEnd: string
  cameras: CameraRecord[]
  matchCount: number
}

export interface TrackingStep3Result {
  kind: 'tracking-step3'
  matches: ImageMatch[]
  summary: string
}

export interface TrackingStep4Result {
  kind: 'tracking-step4'
  summary: string
  associations: Array<{ label: string; value: string }>
}

// ===== Surveillance Step Results =====
export interface SurveillanceStep1Result {
  kind: 'surveillance-step1'
  targetName: string
  targetType: string
  imageUrl: string
  features: FeatureTag[]
}

export interface SurveillanceStep2Result {
  kind: 'surveillance-step2'
  areas: Array<{ name: string; cameraCount: number; enabled: boolean }>
  totalCameras: number
}

export interface SurveillanceStep3Result {
  kind: 'surveillance-step3'
  triggerConditions: Array<{ label: string; enabled: boolean }>
  alertLevel: string
  notifyTargets: string[]
}

export interface SurveillanceStep4Result {
  kind: 'surveillance-step4'
  taskId: string
  status: string
  deployedAt: string
  coverageCameras: number
  estimatedResponseTime: string
}

export type StepResult =
  | FalconStep1Result | FalconStep2Result | FalconStep3Result | FalconStep4Result
  | TrackingStep1Result | TrackingStep2Result | TrackingStep3Result | TrackingStep4Result
  | SurveillanceStep1Result | SurveillanceStep2Result | SurveillanceStep3Result | SurveillanceStep4Result

export interface TaskStep {
  index: number
  id: string
  label: string
  shortLabel: string
  status: StepStatus
  result?: StepResult
  isEditing?: boolean
}

export interface Task {
  id: string
  name: string
  agentId: AgentId
  conversationId: string
  createdAt: Date
  status: 'running' | 'complete' | 'paused'
  steps: TaskStep[]
  activeStepIndex: number
  executingStepIndex: number
}
