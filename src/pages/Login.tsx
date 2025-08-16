import { useState } from 'react'
import { Bot } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Card from '../components/ui/Card'
import { User } from '../types'
import { storage } from '../services/storage'
import { generateId } from '../lib/utils'

interface LoginProps {
  onLogin: (user: User) => void
}

const Login = ({ onLogin }: LoginProps) => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    companySize: '',
    industry: '',
    subscriptionTier: 'basic' as const
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const user: User = {
      userId: generateId(),
      email: formData.email,
      subscriptionTier: formData.subscriptionTier,
      companySize: formData.companySize || 'Small (1-50 employees)',
      industry: formData.industry || 'Manufacturing'
    }

    storage.saveUser(user)
    storage.initializeDemoData(user.userId)
    onLogin(user)
  }

  const handleDemoLogin = () => {
    const demoUser: User = {
      userId: 'demo-user',
      email: 'demo@robobench.com',
      subscriptionTier: 'premium',
      companySize: 'Medium (51-200 employees)',
      industry: 'Manufacturing'
    }

    storage.saveUser(demoUser)
    storage.initializeDemoData(demoUser.userId)
    onLogin(demoUser)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Bot className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-6 text-3xl font-semibold text-foreground">
            Welcome to RoboBench
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Analyze, integrate, and optimize robotics for your business
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              placeholder="you@company.com"
            />

            {isSignUp && (
              <>
                <Select
                  label="Company Size"
                  value={formData.companySize}
                  onValueChange={(value) => setFormData({ ...formData, companySize: value })}
                  placeholder="Select company size"
                >
                  <option value="Small (1-50 employees)">Small (1-50 employees)</option>
                  <option value="Medium (51-200 employees)">Medium (51-200 employees)</option>
                  <option value="Large (200+ employees)">Large (200+ employees)</option>
                </Select>

                <Select
                  label="Industry"
                  value={formData.industry}
                  onValueChange={(value) => setFormData({ ...formData, industry: value })}
                  placeholder="Select industry"
                >
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Retail">Retail</option>
                  <option value="Other">Other</option>
                </Select>

                <Select
                  label="Subscription Plan"
                  value={formData.subscriptionTier}
                  onValueChange={(value) => setFormData({ ...formData, subscriptionTier: value as 'basic' | 'premium' })}
                >
                  <option value="basic">Basic - $29/month</option>
                  <option value="premium">Premium - $99/month</option>
                </Select>
              </>
            )}

            <Button type="submit" className="w-full">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-primary hover:underline"
              >
                {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-border">
            <Button
              onClick={handleDemoLogin}
              variant="outline"
              className="w-full"
            >
              Try Demo Account
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login