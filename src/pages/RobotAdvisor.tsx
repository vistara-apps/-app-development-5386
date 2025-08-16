import { useState } from 'react'
import { Bot, ArrowRight, Check, Loader2 } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Textarea from '../components/ui/Textarea'
import Alert from '../components/ui/Alert'
import { User, RobotRecommendation } from '../types'
import { getRobotRecommendations, AdvisorQuestion } from '../services/openai'

interface RobotAdvisorProps {
  user: User
}

const RobotAdvisor = ({ user }: RobotAdvisorProps) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [recommendations, setRecommendations] = useState<RobotRecommendation[]>([])
  const [answers, setAnswers] = useState<AdvisorQuestion>({
    industry: user.industry,
    companySize: user.companySize,
    budget: '',
    currentProcesses: '',
    painPoints: '',
    goals: ''
  })

  const questions = [
    {
      id: 'budget',
      title: 'What is your budget range for robotic automation?',
      description: 'This helps us recommend solutions within your financial constraints.',
      type: 'select',
      options: [
        'Under $25,000',
        '$25,000 - $50,000',
        '$50,000 - $100,000',
        '$100,000 - $250,000',
        'Over $250,000'
      ]
    },
    {
      id: 'currentProcesses',
      title: 'Describe your current manual processes',
      description: 'What tasks are you looking to automate? Be specific about the workflows.',
      type: 'textarea'
    },
    {
      id: 'painPoints',
      title: 'What are your main operational challenges?',
      description: 'Examples: high labor costs, quality inconsistency, safety concerns, capacity limits.',
      type: 'textarea'
    },
    {
      id: 'goals',
      title: 'What are your primary automation goals?',
      description: 'Examples: increase productivity, reduce costs, improve quality, enhance safety.',
      type: 'textarea'
    }
  ]

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleGetRecommendations()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleGetRecommendations = async () => {
    setLoading(true)
    try {
      const result = await getRobotRecommendations(answers)
      setRecommendations(result.recommendations || [])
      setCurrentStep(questions.length)
    } catch (error) {
      console.error('Error getting recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setRecommendations([])
    setAnswers({
      industry: user.industry,
      companySize: user.companySize,
      budget: '',
      currentProcesses: '',
      painPoints: '',
      goals: ''
    })
  }

  const currentQuestion = questions[currentStep]
  const isComplete = currentStep >= questions.length
  const canProceed = currentQuestion ? answers[currentQuestion.id as keyof AdvisorQuestion] : false

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center py-12">
            <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
            <h2 className="text-xl font-medium mb-2">Analyzing Your Requirements</h2>
            <p className="text-muted-foreground">
              Our AI is finding the best robotic solutions for your business...
            </p>
          </div>
        </Card>
      </div>
    )
  }

  if (isComplete && recommendations.length > 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-semibold mb-2">Your Robot Recommendations</h1>
          <p className="text-muted-foreground">
            Based on your requirements, here are our top recommendations
          </p>
        </div>

        <div className="grid gap-6">
          {recommendations.map((rec, index) => (
            <Card key={index} variant="elevated">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <Bot className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-medium">{rec.robotType}</h3>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">
                      {rec.compatibility}% match
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{rec.manufacturer}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Estimated Cost</p>
                      <p className="text-lg font-semibold text-foreground">{rec.estimatedCost}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Implementation Time</p>
                      <p className="text-lg font-semibold text-foreground">{rec.implementationTime}</p>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm font-medium mb-2">Why This Robot Is Recommended:</p>
                    <p className="text-sm text-muted-foreground">{rec.reasoning}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={handleRestart} variant="outline">
            Get New Recommendations
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Robot Selection Advisor</h1>
        <p className="text-muted-foreground">
          Answer a few questions and we'll recommend the perfect robotic solutions for your business
        </p>
      </div>

      <Card>
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {currentQuestion && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-medium mb-2">{currentQuestion.title}</h2>
              <p className="text-muted-foreground">{currentQuestion.description}</p>
            </div>

            {currentQuestion.type === 'select' && (
              <Select
                value={answers[currentQuestion.id as keyof AdvisorQuestion]}
                onValueChange={(value) =>
                  setAnswers({ ...answers, [currentQuestion.id]: value })
                }
                placeholder="Please select an option"
              >
                {currentQuestion.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}

            {currentQuestion.type === 'textarea' && (
              <Textarea
                value={answers[currentQuestion.id as keyof AdvisorQuestion]}
                onChange={(e) =>
                  setAnswers({ ...answers, [currentQuestion.id]: e.target.value })
                }
                placeholder="Please provide details..."
                rows={4}
              />
            )}

            <div className="flex justify-between">
              <Button
                onClick={handleBack}
                variant="outline"
                disabled={currentStep === 0}
              >
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed}
              >
                {currentStep === questions.length - 1 ? 'Get Recommendations' : 'Next'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Preview of answers */}
      {currentStep > 0 && (
        <Card className="mt-6">
          <h3 className="font-medium mb-3">Your Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Industry:</span>
              <span>{answers.industry}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Company Size:</span>
              <span>{answers.companySize}</span>
            </div>
            {answers.budget && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Budget:</span>
                <span>{answers.budget}</span>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}

export default RobotAdvisor