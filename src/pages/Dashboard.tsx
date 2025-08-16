import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, BarChart3, BookOpen, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Progress from '../components/ui/Progress'
import Alert from '../components/ui/Alert'
import { User, Robot, IntegrationProject, PerformanceLog } from '../types'
import { storage } from '../services/storage'
import { formatNumber } from '../lib/utils'

interface DashboardProps {
  user: User
}

const Dashboard = ({ user }: DashboardProps) => {
  const [robots, setRobots] = useState<Robot[]>([])
  const [projects, setProjects] = useState<IntegrationProject[]>([])
  const [performanceLogs, setPerformanceLogs] = useState<PerformanceLog[]>([])

  useEffect(() => {
    setRobots(storage.getRobots())
    setProjects(storage.getProjects())
    setPerformanceLogs(storage.getPerformanceLogs())
  }, [])

  const activeRobots = robots.length
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const avgUptime = performanceLogs
    .filter(log => log.metricType === 'uptime')
    .reduce((acc, log) => acc + log.value, 0) / 
    performanceLogs.filter(log => log.metricType === 'uptime').length || 0

  const recentAlerts = [
    {
      type: 'warning' as const,
      message: 'Material Handler requires maintenance within 7 days',
      timestamp: '2 hours ago'
    },
    {
      type: 'success' as const,
      message: 'Assembly Cobot achieved 99.2% uptime this week',
      timestamp: '1 day ago'
    }
  ]

  const quickActions = [
    {
      title: 'Get Robot Recommendation',
      description: 'Find the perfect robot for your needs',
      icon: Bot,
      href: '/advisor',
      color: 'text-blue-600'
    },
    {
      title: 'View Analytics',
      description: 'Track performance and ROI',
      icon: BarChart3,
      href: '/analytics',
      color: 'text-green-600'
    },
    {
      title: 'Workflow Guide',
      description: 'Learn integration best practices',
      icon: BookOpen,
      href: '/workflow',
      color: 'text-purple-600'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">
          Welcome back, {user.email}
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening with your robotics integration
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Robots</p>
              <p className="text-2xl font-semibold text-foreground">{activeRobots}</p>
            </div>
            <Bot className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed Projects</p>
              <p className="text-2xl font-semibold text-foreground">{completedProjects}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Average Uptime</p>
              <p className="text-2xl font-semibold text-foreground">{formatNumber(avgUptime)}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-medium mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.title}
                to={action.href}
                className="p-4 rounded-lg border border-border hover:bg-muted transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`h-6 w-6 ${action.color}`} />
                  <div>
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </Card>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-medium mb-4">Recent Alerts</h2>
          <div className="space-y-3">
            {recentAlerts.map((alert, index) => (
              <Alert key={index} variant={alert.type === 'warning' ? 'warning' : 'success'}>
                <div className="flex justify-between items-start">
                  <span>{alert.message}</span>
                  <span className="text-xs text-muted-foreground ml-2">{alert.timestamp}</span>
                </div>
              </Alert>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-medium mb-4">Integration Progress</h2>
          <div className="space-y-4">
            {projects.map((project) => {
              const robot = robots.find(r => r.robotId === project.robotId)
              const progress = project.status === 'completed' ? 100 : 
                             project.status === 'in-progress' ? 65 : 25
              
              return (
                <div key={project.projectId} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{robot?.name || 'Unknown Robot'}</span>
                    <span className="text-sm text-muted-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Get Started Section for New Users */}
      {robots.length === 0 && (
        <Card variant="elevated">
          <div className="text-center py-8">
            <Bot className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-xl font-medium mb-2">Ready to get started?</h2>
            <p className="text-muted-foreground mb-6">
              Let our Robot Advisor help you find the perfect automation solution for your business.
            </p>
            <Link to="/advisor">
              <Button>Start Robot Selection</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard