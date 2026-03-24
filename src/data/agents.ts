import type { AgentDef } from '../types/agent'

export const AGENTS: AgentDef[] = [
  {
    id: 'falcon',
    name: '猎鹰',
    fullName: '猎鹰智能体',
    icon: '🦅',
    description: '擅长通过图片/特征找嫌疑人，擅长车辆查找。',
    greeting: '你好，有哪些任务需要处理',
    steps: [
      { index: 1, id: 'feature-extraction', shortLabel: '目标特征确认', label: '步骤1 · 目标特征确认' },
      { index: 2, id: 'camera-search',      shortLabel: '查找范围确认', label: '步骤2 · 查找范围确认' },
      { index: 3, id: 'image-screening',    shortLabel: '图片筛选',     label: '步骤3 · 图片筛选' },
      { index: 4, id: 'trajectory',         shortLabel: '轨迹分析',     label: '步骤4 · 轨迹整合与位置预测' },
    ]
  },
  {
    id: 'tracking',
    name: '追踪',
    fullName: '追踪智能体',
    icon: '🔍',
    description: '擅长通过图像/特征锁定人员，还原轨迹与落脚点。',
    greeting: '你好，有哪些任务需要处理',
    steps: [
      { index: 1, id: 'portrait-extraction', shortLabel: '人像特征提取', label: '步骤1 · 人像特征提取' },
      { index: 2, id: 'person-match',        shortLabel: '人员比对',     label: '步骤2 · 人员比对' },
      { index: 3, id: 'trajectory-restore',  shortLabel: '轨迹还原',     label: '步骤3 · 轨迹还原' },
      { index: 4, id: 'correlation',         shortLabel: '关联分析',     label: '步骤4 · 关联分析' },
    ]
  },
  {
    id: 'surveillance',
    name: '布控',
    fullName: '布控智能体',
    icon: '🛡️',
    description: '擅长目标布控配置，实现全域摄像头实时预警下发。',
    greeting: '你好，有哪些任务需要处理',
    steps: [
      { index: 1, id: 'target-define',  shortLabel: '目标定义', label: '步骤1 · 目标定义' },
      { index: 2, id: 'scope-setup',    shortLabel: '布控范围', label: '步骤2 · 布控范围设置' },
      { index: 3, id: 'rule-config',    shortLabel: '规则配置', label: '步骤3 · 规则配置' },
      { index: 4, id: 'deploy-alert',   shortLabel: '布控下发', label: '步骤4 · 布控下发' },
    ]
  }
]

export const getAgent = (id: string) => AGENTS.find(a => a.id === id)
