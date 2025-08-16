import { useState, useEffect } from 'react'
import { BookOpen, CheckSquare, Users, Shield, Clock, Lightbulb } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Select from '../components/ui/Select'
import Alert from '../components/ui/Alert'
import Progress from '../components/ui/Progress'
import { User, Robot } from '../types'
import { storage } from '../services/storage'
import { generateWorkflowGuide } from '../services/openai'

interface WorkflowGuideProps {
  user: User
}

const WorkflowGuide = ({ user }: WorkflowGuideProps) => {
  const [selectedRobot, setSelectedRobot] = useState('')
  const [robots, setRobots] = useState<Robot[]>([])
  const [guide, setGuide] = useState('')
  const [loading, setLoading] = useState(false)
  const [checklist, setChecklist] = useState<{[key: string]: boolean}>({})

  useEffect(() => {
    setRobots(storage.getRobots())
  }, [])

  const handleGenerateGuide = async () => {
    if (!selectedRobot) return

    const robot = robots.find(r => r.robotId === selectedRobot)
    if (!robot) return

    setLoading(true)
    try {
      const generatedGuide = await generateWorkflowGuide(robot.type, user.industry)
      setGuide(generatedGuide)
    } catch (error) {
      console.error('Error generating guide:', error)
    } finally {
      setLoading(false)
    }
  }

  const preImplementationChecklist = [
    'Conduct facility assessment and layout planning',
    'Identify all stakeholders and integration team',
    'Review safety requirements and regulations',
    'Assess current workflow and identify modification points',
    'Plan downtime and transition schedule',
    'Prepare budget for installation and training',
    'Establish success metrics and KPIs'
  ]

  const trainingModules = [
    {
      title: 'Robot Operation Basics',
      duration: '2-3 days',
      icon: Users,
      description: 'Learn fundamental operation procedures and controls'
    },
    {
      title: 'Safety Protocols',
      duration: '1 day',
      icon: Shield,
      description: 'Critical safety measures and emergency procedures'
    },
    {
      title: 'Maintenance Procedures',
      duration: '1 day',
      icon: CheckSquare,
      description: 'Daily, weekly, and monthly maintenance tasks'
    },
    {
      title: 'Troubleshooting',
      duration: '0.5 day',
      icon: Lightbulb,
      description: 'Common issues identification and resolution'
    }
  ]

  const implementationTimeline = [
    { phase: 'Site Preparation', duration: '1-2 weeks', progress: 100 },
    { phase: 'Installation & Setup', duration: '1 week', progress: 100 },
    { phase: 'Configuration & Testing', duration: '1 week', progress: 75 },
    { phase: 'Staff Training', duration: '1 week', progress: 50 },
    { phase: 'Full Deployment', duration: '1 week', progress: 25 },
    { phase: 'Optimization', duration: 'Ongoing', progress: 10 }
  ]

  const toggleChecklistItem = (index: number) => {
    setChecklist(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const checkedItems = Object.values(checklist).filter(Boolean).length
  const completionPercentage = (checkedItems / preImplementationChecklist.length) * 100

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Workflow Integration Guide</h1>
        <p className="text-muted-foreground">
          Comprehensive guides and best practices for successful robotic integration
        </p>
      </div>

      {/* Robot Selection for Custom Guide */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-medium">Custom Implementation Guide</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <Select
            label="Select Robot for Custom Guide"
            value={selectedRobot}
            onValueChange={setSelectedRobot}
            placeholder="Choose a robot"
          >
            {robots.map((robot) => (
              <option key={robot.robotId} value={robot.robotId}>
                {robot.name} ({robot.type})
              </option>
            ))}
          </Select>
          
          <div className="flex items-end">
            <Button 
              onClick={handleGenerateGuide}
              disabled={!selectedRobot || loading}
              className="w-full"
            >
              {loading ? 'Generating...' : 'Generate Guide'}
            </Button>
          </div>
        </div>

        {guide && (
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-3">Implementation Guide</h3>
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-muted-foreground">
                {guide}
              </pre>
            </div>
          </div>
        )}
      </Card>

      {/* Pre-Implementation Checklist */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <CheckSquare className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-medium">Pre-Implementation Checklist</h2>
          </div>
          <div className="text-sm text-muted-foreground">
            {checkedItems} of {preImplementationChecklist.length} completed
          </div>
        </div>

        <div className="mb-4">
          <Progress value={completionPercentage} />
        </div>

        <div className="space-y-3">
          {preImplementationChecklist.map((item, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted cursor-pointer"
              onClick={() => toggleChecklistItem(index)}
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                checklist[index] 
                  ? 'bg-primary border-primary text-white' 
                  : 'border-border'
              }`}>
                {checklist[index] && <CheckSquare className="h-3 w-3" />}
              </div>
              <span className={`text-sm ${
                checklist[index] ? 'line-through text-muted-foreground' : 'text-foreground'
              }`}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Training Modules */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Users className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-medium">Staff Training Program</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trainingModules.map((module, index) => {
            const Icon = module.icon
            return (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="font-medium">{module.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{module.description}</p>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{module.duration}</span>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Implementation Timeline */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Clock className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-medium">Implementation Timeline</h2>
        </div>

        <div className="space-y-4">
          {implementationTimeline.map((phase, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium">{phase.phase}</span>
                  <span className="text-sm text-muted-foreground ml-2">({phase.duration})</span>
                </div>
                <span className="text-sm text-muted-foreground">{phase.progress}%</span>
              </div>
              <Progress value={phase.progress} />
            </div>
          ))}
        </div>
      </Card>

      {/* Best Practices */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-medium">Integration Best Practices</h2>
        </div>

        <div className="space-y-4">
          <Alert variant="info">
            <strong>Start Small:</strong> Begin with pilot implementations to validate the approach before full-scale deployment.
          </Alert>

          <Alert variant="warning">
            <strong>Change Management:</strong> Involve employees early in the process and address concerns proactively to ensure smooth adoption.
          </Alert>

          <Alert variant="success">
            <strong>Continuous Monitoring:</strong> Establish regular performance reviews and optimization cycles to maximize ROI.
          </Alert>
        </div>
      </Card>
    </div>
  )
}

export default WorkflowGuide