export interface User {
  userId: string
  email: string
  subscriptionTier: 'basic' | 'premium'
  companySize: string
  industry: string
}

export interface Robot {
  robotId: string
  name: string
  type: string
  manufacturer: string
  performanceSpecs: {
    maxPayload?: number
    reach?: number
    accuracy?: number
    speed?: number
  }
  compatibilityNotes: string
  userId: string
}

export interface IntegrationProject {
  projectId: string
  userId: string
  robotId: string
  integrationStartDate: string
  workflowChanges: string[]
  trainingMaterials: string[]
  status: 'planning' | 'in-progress' | 'completed'
}

export interface PerformanceLog {
  logId: string
  robotId: string
  timestamp: string
  metricType: 'uptime' | 'output' | 'errorRate' | 'efficiency'
  value: number
  notes?: string
}

export interface RobotRecommendation {
  robotType: string
  manufacturer: string
  reasoning: string
  compatibility: number
  estimatedCost: string
  implementationTime: string
}