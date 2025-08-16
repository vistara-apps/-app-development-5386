import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, AlertTriangle, DollarSign, Clock, Plus } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Alert from '../components/ui/Alert'
import { User, Robot, PerformanceLog } from '../types'
import { storage } from '../services/storage'
import { formatNumber, generateId } from '../lib/utils'

interface AnalyticsProps {
  user: User
}

const Analytics = ({ user }: AnalyticsProps) => {
  const [robots, setRobots] = useState<Robot[]>([])
  const [performanceLogs, setPerformanceLogs] = useState<PerformanceLog[]>([])
  const [selectedRobot, setSelectedRobot] = useState('')
  const [showAddData, setShowAddData] = useState(false)
  const [newLog, setNewLog] = useState({
    robotId: '',
    metricType: 'uptime' as const,
    value: '',
    notes: ''
  })

  useEffect(() => {
    const robotsData = storage.getRobots()
    const logsData = storage.getPerformanceLogs()
    setRobots(robotsData)
    setPerformanceLogs(logsData)
    
    if (robotsData.length > 0 && !selectedRobot) {
      setSelectedRobot(robotsData[0].robotId)
    }
  }, [])

  const addPerformanceLog = () => {
    if (!newLog.robotId || !newLog.value) return

    const log: PerformanceLog = {
      logId: generateId(),
      robotId: newLog.robotId,
      timestamp: new Date().toISOString(),
      metricType: newLog.metricType,
      value: parseFloat(newLog.value),
      notes: newLog.notes
    }

    storage.addPerformanceLog(log)
    setPerformanceLogs([...performanceLogs, log])
    setNewLog({ robotId: '', metricType: 'uptime', value: '', notes: '' })
    setShowAddData(false)
  }

  // Calculate overall metrics
  const totalRobots = robots.length
  const avgUptime = performanceLogs
    .filter(log => log.metricType === 'uptime')
    .reduce((acc, log, _, arr) => acc + log.value / arr.length, 0) || 0

  const totalOutput = performanceLogs
    .filter(log => log.metricType === 'output')
    .reduce((acc, log) => acc + log.value, 0)

  const estimatedSavings = totalOutput * 0.15 // Rough calculation

  // Prepare chart data
  const uptimeData = robots.map(robot => {
    const robotLogs = performanceLogs.filter(log => 
      log.robotId === robot.robotId && log.metricType === 'uptime'
    )
    const avgUptime = robotLogs.reduce((acc, log) => acc + log.value, 0) / robotLogs.length || 0
    
    return {
      name: robot.name,
      uptime: avgUptime,
      target: 95
    }
  })

  const outputTrendData = performanceLogs
    .filter(log => log.metricType === 'output')
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .slice(-7)
    .map(log => ({
      date: new Date(log.timestamp).toLocaleDateString(),
      output: log.value
    }))

  const metricDistribution = [
    { name: 'Uptime', value: avgUptime, color: '#10B981' },
    { name: 'Efficiency', value: 87, color: '#3B82F6' },
    { name: 'Quality', value: 94, color: '#8B5CF6' },
    { name: 'Safety', value: 99, color: '#F59E0B' }
  ]

  const selectedRobotData = selectedRobot ? 
    performanceLogs.filter(log => log.robotId === selectedRobot) : []

  const robotMetrics = selectedRobotData.reduce((acc, log) => {
    if (!acc[log.metricType]) acc[log.metricType] = []
    acc[log.metricType].push(log.value)
    return acc
  }, {} as Record<string, number[]>)

  const alerts = [
    {
      type: 'warning' as const,
      message: 'Material Handler uptime below 95% target (94.2%)',
      priority: 'High'
    },
    {
      type: 'info' as const,
      message: 'Assembly Cobot scheduled for maintenance next week',
      priority: 'Medium'
    }
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Performance Analytics</h1>
          <p className="text-muted-foreground mt-2">
            Track and optimize your robotics performance
          </p>
        </div>
        
        {user.subscriptionTier === 'premium' && (
          <Button onClick={() => setShowAddData(!showAddData)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Performance Data
          </Button>
        )}
      </div>

      {/* Add Data Modal */}
      {showAddData && (
        <Card variant="elevated">
          <h3 className="text-lg font-medium mb-4">Add Performance Data</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Select
              label="Robot"
              value={newLog.robotId}
              onValueChange={(value) => setNewLog({ ...newLog, robotId: value })}
              placeholder="Select robot"
            >
              {robots.map((robot) => (
                <option key={robot.robotId} value={robot.robotId}>
                  {robot.name}
                </option>
              ))}
            </Select>

            <Select
              label="Metric Type"
              value={newLog.metricType}
              onValueChange={(value) => setNewLog({ ...newLog, metricType: value as any })}
            >
              <option value="uptime">Uptime (%)</option>
              <option value="output">Output (units)</option>
              <option value="errorRate">Error Rate (%)</option>
              <option value="efficiency">Efficiency (%)</option>
            </Select>

            <Input
              label="Value"
              type="number"
              value={newLog.value}
              onChange={(e) => setNewLog({ ...newLog, value: e.target.value })}
              placeholder="Enter metric value"
            />

            <Input
              label="Notes (Optional)"
              value={newLog.notes}
              onChange={(e) => setNewLog({ ...newLog, notes: e.target.value })}
              placeholder="Additional notes"
            />
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowAddData(false)}>
              Cancel
            </Button>
            <Button onClick={addPerformanceLog}>
              Add Data
            </Button>
          </div>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Robots</p>
              <p className="text-2xl font-semibold text-foreground">{totalRobots}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg Uptime</p>
              <p className="text-2xl font-semibold text-foreground">{formatNumber(avgUptime)}%</p>
            </div>
            <Clock className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Output</p>
              <p className="text-2xl font-semibold text-foreground">{totalOutput.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Est. Savings</p>
              <p className="text-2xl font-semibold text-foreground">${estimatedSavings.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Robot Uptime Chart */}
        <Card>
          <h3 className="text-lg font-medium mb-4">Robot Uptime Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={uptimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="uptime" fill="#3B82F6" />
              <Bar dataKey="target" fill="#E5E7EB" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Output Trend */}
        <Card>
          <h3 className="text-lg font-medium mb-4">Output Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={outputTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="output" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Performance Distribution */}
        <Card>
          <h3 className="text-lg font-medium mb-4">Performance Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={metricDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${formatNumber(value)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {metricDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Individual Robot Analysis */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Individual Robot Analysis</h3>
            <Select
              value={selectedRobot}
              onValueChange={setSelectedRobot}
            >
              {robots.map((robot) => (
                <option key={robot.robotId} value={robot.robotId}>
                  {robot.name}
                </option>
              ))}
            </Select>
          </div>
          
          {selectedRobot && (
            <div className="space-y-4">
              {Object.entries(robotMetrics).map(([metric, values]) => {
                const avg = values.reduce((a, b) => a + b, 0) / values.length
                const latest = values[values.length - 1]
                const trend = latest > avg ? 'up' : 'down'
                
                return (
                  <div key={metric} className="flex justify-between items-center p-3 border border-border rounded">
                    <div>
                      <p className="font-medium capitalize">{metric}</p>
                      <p className="text-sm text-muted-foreground">
                        Latest: {formatNumber(latest)}{metric === 'output' ? ' units' : '%'}
                      </p>
                    </div>
                    <div className={`text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {trend === 'up' ? '↗' : '↘'} {formatNumber(avg)}{metric === 'output' ? '' : '%'} avg
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>

      {/* Alerts and Notifications */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-medium">Performance Alerts</h3>
        </div>
        
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <Alert key={index} variant={alert.type === 'warning' ? 'warning' : 'info'}>
              <div className="flex justify-between items-start">
                <span>{alert.message}</span>
                <span className="text-xs bg-muted px-2 py-1 rounded ml-2">
                  {alert.priority}
                </span>
              </div>
            </Alert>
          ))}
        </div>
      </Card>

      {/* Subscription Upgrade Prompt for Basic Users */}
      {user.subscriptionTier === 'basic' && (
        <Card variant="elevated">
          <div className="text-center py-6">
            <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Unlock Advanced Analytics</h3>
            <p className="text-muted-foreground mb-4">
              Upgrade to Premium for predictive maintenance alerts, custom reports, and real-time API integrations.
            </p>
            <Button>Upgrade to Premium</Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Analytics