import { User, Robot, IntegrationProject, PerformanceLog } from '../types'

// Mock database using localStorage for demo purposes
// In production, this would be replaced with Supabase or another backend

class StorageService {
  private getKey(key: string) {
    return `robobench_${key}`
  }

  // User management
  saveUser(user: User) {
    localStorage.setItem(this.getKey('user'), JSON.stringify(user))
  }

  getUser(): User | null {
    const userData = localStorage.getItem(this.getKey('user'))
    return userData ? JSON.parse(userData) : null
  }

  // Robots
  saveRobots(robots: Robot[]) {
    localStorage.setItem(this.getKey('robots'), JSON.stringify(robots))
  }

  getRobots(): Robot[] {
    const robotsData = localStorage.getItem(this.getKey('robots'))
    return robotsData ? JSON.parse(robotsData) : []
  }

  addRobot(robot: Robot) {
    const robots = this.getRobots()
    robots.push(robot)
    this.saveRobots(robots)
  }

  // Integration Projects
  saveProjects(projects: IntegrationProject[]) {
    localStorage.setItem(this.getKey('projects'), JSON.stringify(projects))
  }

  getProjects(): IntegrationProject[] {
    const projectsData = localStorage.getItem(this.getKey('projects'))
    return projectsData ? JSON.parse(projectsData) : []
  }

  addProject(project: IntegrationProject) {
    const projects = this.getProjects()
    projects.push(project)
    this.saveProjects(projects)
  }

  updateProject(projectId: string, updates: Partial<IntegrationProject>) {
    const projects = this.getProjects()
    const index = projects.findIndex(p => p.projectId === projectId)
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updates }
      this.saveProjects(projects)
    }
  }

  // Performance Logs
  savePerformanceLogs(logs: PerformanceLog[]) {
    localStorage.setItem(this.getKey('performance_logs'), JSON.stringify(logs))
  }

  getPerformanceLogs(): PerformanceLog[] {
    const logsData = localStorage.getItem(this.getKey('performance_logs'))
    return logsData ? JSON.parse(logsData) : []
  }

  addPerformanceLog(log: PerformanceLog) {
    const logs = this.getPerformanceLogs()
    logs.push(log)
    this.savePerformanceLogs(logs)
  }

  getPerformanceLogsByRobot(robotId: string): PerformanceLog[] {
    return this.getPerformanceLogs().filter(log => log.robotId === robotId)
  }

  // Initialize demo data
  initializeDemoData(userId: string) {
    // Add demo robots
    const demoRobots: Robot[] = [
      {
        robotId: 'robot-1',
        name: 'Assembly Cobot',
        type: 'Collaborative Robot',
        manufacturer: 'Universal Robots',
        performanceSpecs: {
          maxPayload: 10,
          reach: 1300,
          accuracy: 0.1,
          speed: 1.5
        },
        compatibilityNotes: 'Compatible with standard assembly lines',
        userId
      },
      {
        robotId: 'robot-2',
        name: 'Material Handler',
        type: 'Automated Guided Vehicle',
        manufacturer: 'MiR',
        performanceSpecs: {
          maxPayload: 250,
          speed: 2.0
        },
        compatibilityNotes: 'Requires navigation mapping setup',
        userId
      }
    ]

    // Add demo projects
    const demoProjects: IntegrationProject[] = [
      {
        projectId: 'project-1',
        userId,
        robotId: 'robot-1',
        integrationStartDate: '2024-01-15',
        workflowChanges: [
          'Modified assembly line layout',
          'Updated safety protocols',
          'Integrated with existing MES system'
        ],
        trainingMaterials: [
          'Robot operation manual',
          'Safety training video',
          'Maintenance checklist'
        ],
        status: 'completed'
      }
    ]

    // Add demo performance logs
    const demoLogs: PerformanceLog[] = [
      {
        logId: 'log-1',
        robotId: 'robot-1',
        timestamp: '2024-01-20T09:00:00Z',
        metricType: 'uptime',
        value: 98.5,
        notes: 'Excellent performance this week'
      },
      {
        logId: 'log-2',
        robotId: 'robot-1',
        timestamp: '2024-01-20T09:00:00Z',
        metricType: 'output',
        value: 1250,
        notes: 'Units produced today'
      },
      {
        logId: 'log-3',
        robotId: 'robot-2',
        timestamp: '2024-01-20T09:00:00Z',
        metricType: 'uptime',
        value: 95.2,
        notes: 'Minor maintenance required'
      }
    ]

    this.saveRobots(demoRobots)
    this.saveProjects(demoProjects)
    this.savePerformanceLogs(demoLogs)
  }
}

export const storage = new StorageService()