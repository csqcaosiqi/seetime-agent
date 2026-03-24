import type {
  FalconStep1Result, FalconStep2Result, FalconStep3Result, FalconStep4Result,
  TrackingStep1Result, TrackingStep2Result, TrackingStep3Result, TrackingStep4Result,
  SurveillanceStep1Result, SurveillanceStep2Result, SurveillanceStep3Result, SurveillanceStep4Result,
} from '../types/task'

// ===== FALCON SCENARIO =====
export const falconThinkingText = `收到任务：追踪黄色面包车，车牌京A·12345，昨日下午出现于安定门附近。

分析任务类型：车辆跨摄像头追踪，匹配「猎鹰智能体」专项能力。任务拆解如下：
① 首先从图像或描述中提取目标车辆的外观特征，建立特征档案；
② 根据目标最后出现的时间地点，确定摄像头排查范围；
③ 调用SeeMind视觉模型对摄像头图像进行批量比对筛选；
④ 整合多点位出现记录，还原行驶轨迹并预测当前位置。`

export const falconStep1: FalconStep1Result = {
  kind: 'falcon-step1',
  imageUrl: 'https://picsum.photos/seed/yellowvan/400/300',
  vehicleType: '面包车',
  color: '黄色',
  plateNumber: '京A·12345',
  features: [
    { id: 'f1', label: '汽车', category: 'type', selected: true },
    { id: 'f2', label: '面包车', category: 'type', selected: true },
    { id: 'f3', label: '黄色车身', category: 'color', selected: true },
    { id: 'f4', label: '京A·12345', category: 'plate', selected: true },
    { id: 'f5', label: '顶部行李架', category: 'feature', selected: false },
    { id: 'f6', label: '右侧贴纸', category: 'feature', selected: false },
  ]
}

export const falconStep1Actions = [
  { id: 'a1', label: '上传图像至SeeMind-VLM接口', progress: 0, status: 'pending' as const },
  { id: 'a2', label: '提取车辆外观特征向量', progress: 0, status: 'pending' as const },
  { id: 'a3', label: '车牌OCR识别与校验', progress: 0, status: 'pending' as const },
  { id: 'a4', label: '特征结构化存档', progress: 0, status: 'pending' as const },
]

export const falconStep2: FalconStep2Result = {
  kind: 'falcon-step2',
  timeRangeStart: '2026年3月22日 14:00',
  timeRangeEnd: '2026年3月23日 14:00',
  cameras: [
    { index: 1, name: '安定门内大街-交道口大街交叉口（高空球机）', location: '东城区安定门内大街1号', cameraId: 'CAM-ADMN-001', excluded: false },
    { index: 2, name: '安定门内大街-方家胡同路口-主路卡口', location: '东城区方家胡同路口', cameraId: 'CAM-ADMN-002', excluded: false },
    { index: 3, name: '雍和宫大街-北新桥路口-东南角', location: '东城区雍和宫大街15号', cameraId: 'CAM-YHGD-001', excluded: false },
    { index: 4, name: '北新桥三条-东四十条路口', location: '东城区北新桥三条', cameraId: 'CAM-BXQ-001', excluded: false },
    { index: 5, name: '东四北大街-朝阳门路口（高空）', location: '东城区东四北大街88号', cameraId: 'CAM-DSB-001', excluded: false },
    { index: 6, name: '交道口南大街-府学胡同交叉口', location: '东城区交道口南大街', cameraId: 'CAM-JDK-001', excluded: false },
    { index: 7, name: '鼓楼东大街-旧鼓楼大街交叉口-西北角', location: '西城区鼓楼东大街', cameraId: 'CAM-GLD-001', excluded: false },
    { index: 8, name: '安定门外大街-安外三条路口', location: '东城区安定门外大街', cameraId: 'CAM-ADW-001', excluded: false },
    { index: 9, name: '和平里北街-和平里中街交叉口', location: '东城区和平里北街', cameraId: 'CAM-HPL-001', excluded: false },
    { index: 10, name: '北苑路-望京桥（卡口）', location: '朝阳区北苑路望京桥', cameraId: 'CAM-BY-001', excluded: false },
  ]
}

export const falconStep2Actions = [
  { id: 'b1', label: '解析目标最后出现坐标', progress: 0, status: 'pending' as const },
  { id: 'b2', label: '查询周边500m摄像头资源', progress: 0, status: 'pending' as const },
  { id: 'b3', label: '按时间范围过滤有效摄像头', progress: 0, status: 'pending' as const },
  { id: 'b4', label: '摄像头清单确认', progress: 0, status: 'pending' as const },
]

export const falconStep3: FalconStep3Result = {
  kind: 'falcon-step3',
  targetImageUrl: 'https://picsum.photos/seed/yellowvan/160/120',
  matches: [
    { id: 'm1', imageUrl: 'https://picsum.photos/seed/van001/240/160', confidence: 94, timestamp: '03-22 14:32', location: '安定门内大街-交道口', cameraId: 'CAM-ADMN-001', excluded: false },
    { id: 'm2', imageUrl: 'https://picsum.photos/seed/van002/240/160', confidence: 88, timestamp: '03-22 15:07', location: '方家胡同路口', cameraId: 'CAM-ADMN-002', excluded: false },
    { id: 'm3', imageUrl: 'https://picsum.photos/seed/van003/240/160', confidence: 82, timestamp: '03-22 15:41', location: '北新桥三条', cameraId: 'CAM-BXQ-001', excluded: false },
    { id: 'm4', imageUrl: 'https://picsum.photos/seed/van004/240/160', confidence: 76, timestamp: '03-22 16:18', location: '东四北大街', cameraId: 'CAM-DSB-001', excluded: false },
    { id: 'm5', imageUrl: 'https://picsum.photos/seed/van005/240/160', confidence: 85, timestamp: '03-22 17:03', location: '和平里北街', cameraId: 'CAM-HPL-001', excluded: false },
    { id: 'm6', imageUrl: 'https://picsum.photos/seed/van006/240/160', confidence: 41, timestamp: '03-22 17:55', location: '鼓楼东大街', cameraId: 'CAM-GLD-001', excluded: false },
  ]
}

export const falconStep3Actions = [
  { id: 'c1', label: '对10路摄像头发起批量检索', progress: 0, status: 'pending' as const },
  { id: 'c2', label: 'SeeMind-VLM逐帧特征比对', progress: 0, status: 'pending' as const },
  { id: 'c3', label: '置信度排序与去重', progress: 0, status: 'pending' as const },
  { id: 'c4', label: '筛选结果结构化输出', progress: 0, status: 'pending' as const },
]

export const falconStep4: FalconStep4Result = {
  kind: 'falcon-step4',
  summary: '根据5个有效匹配点位（置信度≥70%）还原目标车辆轨迹：从安定门内大街出发，经由方家胡同、北新桥、东四北大街，最终于17:03出现在和平里北街，轨迹方向持续向东北移动。综合判断，目标当前有 70% 概率位于亚运村/北苑路一带，建议重点排查该区域卡口。',
  trajectoryRecords: [
    { behavior: '正常通行', timestamp: '2026.03.22 14:32', location: '安定门内大街-交道口大街', imageUrl: 'https://picsum.photos/seed/van001/80/60' },
    { behavior: '短暂停车约8分钟', timestamp: '2026.03.22 15:07', location: '方家胡同-安定门内大街路口', imageUrl: 'https://picsum.photos/seed/van002/80/60' },
    { behavior: '正常通行', timestamp: '2026.03.22 15:41', location: '北新桥三条-东四十条路口', imageUrl: 'https://picsum.photos/seed/van003/80/60' },
    { behavior: '正常通行', timestamp: '2026.03.22 16:18', location: '东四北大街-朝阳门路口', imageUrl: 'https://picsum.photos/seed/van004/80/60' },
    { behavior: '疑似减速', timestamp: '2026.03.22 17:03', location: '和平里北街-和平里中街交叉口', imageUrl: 'https://picsum.photos/seed/van005/80/60' },
  ]
}

export const falconStep4Actions = [
  { id: 'd1', label: '按时间序列排列匹配点位', progress: 0, status: 'pending' as const },
  { id: 'd2', label: '计算点位间行驶时速与方向', progress: 0, status: 'pending' as const },
  { id: 'd3', label: '异常行为识别（停车/绕行）', progress: 0, status: 'pending' as const },
  { id: 'd4', label: '预测当前位置概率分布', progress: 0, status: 'pending' as const },
]

// ===== TRACKING SCENARIO =====
export const trackingThinkingText = `任务分析：追踪可疑人员，目标于今日上午10时在三里屯附近最后被目击。

匹配「追踪智能体」：人员跟踪专项能力。任务规划：
① 提取目标人员的人像特征，包括体型、衣着、步态等；
② 在目标最后出现区域的摄像头中进行人员比对；
③ 还原行动轨迹，识别途经地点与停留时间；
④ 分析关联信息，评估可能的落脚点。`

export const trackingStep1: TrackingStep1Result = {
  kind: 'tracking-step1',
  imageUrl: 'https://picsum.photos/seed/person01/300/400',
  gender: '男性',
  age: '35-45岁',
  height: '约175cm',
  clothing: '深色夹克，蓝色牛仔裤，黑色双肩包',
  features: [
    { id: 'p1', label: '男性', category: 'type', selected: true },
    { id: 'p2', label: '深色夹克', category: 'feature', selected: true },
    { id: 'p3', label: '蓝色牛仔裤', category: 'feature', selected: true },
    { id: 'p4', label: '黑色双肩包', category: 'feature', selected: true },
    { id: 'p5', label: '戴帽子', category: 'feature', selected: false },
  ]
}

export const trackingStep2: TrackingStep2Result = {
  kind: 'tracking-step2',
  timeRangeStart: '2026年3月23日 09:00',
  timeRangeEnd: '2026年3月23日 12:00',
  cameras: [
    { index: 1, name: '三里屯北街-工体北路交叉口', location: '朝阳区三里屯北街', cameraId: 'CAM-SLT-001', excluded: false },
    { index: 2, name: '三里屯SOHO南入口', location: '朝阳区工体北路8号', cameraId: 'CAM-SLT-002', excluded: false },
    { index: 3, name: '工体北路-东大桥路口', location: '朝阳区工体北路', cameraId: 'CAM-GBL-001', excluded: false },
    { index: 4, name: '朝阳公园西路-亮马河路口', location: '朝阳区朝阳公园西路', cameraId: 'CAM-CYG-001', excluded: false },
    { index: 5, name: '东三环北路-农展馆南路', location: '朝阳区东三环北路', cameraId: 'CAM-DSH-001', excluded: false },
    { index: 6, name: '呼家楼-金台路地铁口', location: '朝阳区呼家楼北街', cameraId: 'CAM-HJL-001', excluded: false },
  ],
  matchCount: 4
}

export const trackingStep3: TrackingStep3Result = {
  kind: 'tracking-step3',
  matches: [
    { id: 'pm1', imageUrl: 'https://picsum.photos/seed/person001/200/140', confidence: 91, timestamp: '10:03', location: '三里屯北街路口', cameraId: 'CAM-SLT-001', excluded: false },
    { id: 'pm2', imageUrl: 'https://picsum.photos/seed/person002/200/140', confidence: 85, timestamp: '10:28', location: '三里屯SOHO南入口', cameraId: 'CAM-SLT-002', excluded: false },
    { id: 'pm3', imageUrl: 'https://picsum.photos/seed/person003/200/140', confidence: 78, timestamp: '10:55', location: '工体北路-东大桥路口', cameraId: 'CAM-GBL-001', excluded: false },
    { id: 'pm4', imageUrl: 'https://picsum.photos/seed/person004/200/140', confidence: 72, timestamp: '11:34', location: '呼家楼-金台路地铁口', cameraId: 'CAM-HJL-001', excluded: false },
  ],
  summary: '识别到目标人员从三里屯出发，向东南方向移动，最终于11:34出现在呼家楼地铁口。'
}

export const trackingStep4: TrackingStep4Result = {
  kind: 'tracking-step4',
  summary: '目标人员活动轨迹分析完成。从三里屯出发，沿工体北路向东步行约3.2km，全程约90分钟，行动规律，无明显规避监控行为。推测目标可能乘坐地铁6号线或朝阳公园方向。',
  associations: [
    { label: '同行人员', value: '无，单独行动' },
    { label: '车辆关联', value: '未发现关联车辆' },
    { label: '停留地点', value: '三里屯SOHO附近约18分钟' },
    { label: '最终去向', value: '呼家楼地铁站入口（置信度72%）' },
    { label: '风险评估', value: '低风险，行动正常' },
  ]
}

// ===== SURVEILLANCE SCENARIO =====
export const surveillanceThinkingText = `布控任务：对指定目标人员实施实时预警布控，需覆盖重点区域摄像头网络。

任务规划：
① 明确布控目标特征信息，建立目标档案；
② 确定布控覆盖的地理范围和摄像头资源；
③ 配置触发规则、预警级别和通知对象；
④ 将布控任务下发至前端摄像头系统，激活实时监控。`

export const surveillanceStep1: SurveillanceStep1Result = {
  kind: 'surveillance-step1',
  targetName: '目标A（代号）',
  targetType: '重点关注人员',
  imageUrl: 'https://picsum.photos/seed/target01/300/360',
  features: [
    { id: 's1', label: '男性', category: 'type', selected: true },
    { id: 's2', label: '40-50岁', category: 'feature', selected: true },
    { id: 's3', label: '身高约178cm', category: 'feature', selected: true },
    { id: 's4', label: '圆脸', category: 'feature', selected: true },
    { id: 's5', label: '眼镜', category: 'feature', selected: true },
  ]
}

export const surveillanceStep2: SurveillanceStep2Result = {
  kind: 'surveillance-step2',
  areas: [
    { name: '朝阳区核心区', cameraCount: 142, enabled: true },
    { name: '东城区重点路段', cameraCount: 89, enabled: true },
    { name: '首都机场T2/T3', cameraCount: 56, enabled: true },
    { name: '北京南站', cameraCount: 38, enabled: false },
    { name: '北京西站', cameraCount: 41, enabled: false },
  ],
  totalCameras: 287
}

export const surveillanceStep3: SurveillanceStep3Result = {
  kind: 'surveillance-step3',
  triggerConditions: [
    { label: '人脸置信度 ≥ 85%', enabled: true },
    { label: '出现在布控区域内', enabled: true },
    { label: '布控时段内（全天24小时）', enabled: true },
    { label: '触发后静默10分钟再次推送', enabled: true },
    { label: '关联车辆同步报警', enabled: false },
  ],
  alertLevel: '一级（紧急）',
  notifyTargets: ['本单位值班室', '东城分局情报中心', '朝阳分局视频研判室']
}

export const surveillanceStep4: SurveillanceStep4Result = {
  kind: 'surveillance-step4',
  taskId: 'TASK-2026-0323-0042',
  status: '已激活',
  deployedAt: '2026年3月23日 14:38:22',
  coverageCameras: 287,
  estimatedResponseTime: '≤30秒'
}

// Seed conversation history
export const seedConversations = [
  { id: 'seed-1', title: '黄色面包车轨迹追踪', agentId: 'falcon' as const },
  { id: 'seed-2', title: '嫌疑人员活动排查', agentId: 'tracking' as const },
  { id: 'seed-3', title: '重点人员布控任务下发', agentId: 'surveillance' as const },
  { id: 'seed-4', title: '案发地周边车辆排查', agentId: 'falcon' as const },
  { id: 'seed-5', title: '跨区域人员追踪分析', agentId: 'tracking' as const },
]
