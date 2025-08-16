import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export interface AdvisorQuestion {
  industry: string
  companySize: string
  budget: string
  currentProcesses: string
  painPoints: string
  goals: string
}

export async function getRobotRecommendations(answers: AdvisorQuestion) {
  try {
    const prompt = `Based on the following business information, recommend 2-3 suitable robotic solutions:

Industry: ${answers.industry}
Company Size: ${answers.companySize}
Budget: ${answers.budget}
Current Processes: ${answers.currentProcesses}
Pain Points: ${answers.painPoints}
Goals: ${answers.goals}

Please provide recommendations in this JSON format:
{
  "recommendations": [
    {
      "robotType": "Type of robot",
      "manufacturer": "Recommended manufacturer",
      "reasoning": "Why this robot is suitable",
      "compatibility": 85,
      "estimatedCost": "$50,000 - $80,000",
      "implementationTime": "3-6 months"
    }
  ]
}`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert robotics consultant helping SMEs choose the right robotic solutions. Provide practical, cost-effective recommendations.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    // Try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    // Fallback response if JSON parsing fails
    return {
      recommendations: [
        {
          robotType: 'Collaborative Robot (Cobot)',
          manufacturer: 'Universal Robots',
          reasoning: 'Based on your requirements, a collaborative robot would be ideal for your operation.',
          compatibility: 85,
          estimatedCost: '$35,000 - $55,000',
          implementationTime: '2-4 months'
        }
      ]
    }
  } catch (error) {
    console.error('Error getting AI recommendations:', error)
    // Return demo recommendations as fallback
    return {
      recommendations: [
        {
          robotType: 'Collaborative Robot (Cobot)',
          manufacturer: 'Universal Robots',
          reasoning: 'Ideal for small to medium operations requiring flexible automation with safe human-robot collaboration.',
          compatibility: 85,
          estimatedCost: '$35,000 - $55,000',
          implementationTime: '2-4 months'
        },
        {
          robotType: 'Automated Guided Vehicle (AGV)',
          manufacturer: 'MiR',
          reasoning: 'Perfect for material handling and logistics automation in your facility.',
          compatibility: 78,
          estimatedCost: '$25,000 - $40,000',
          implementationTime: '1-3 months'
        }
      ]
    }
  }
}

export async function generateWorkflowGuide(robotType: string, industry: string) {
  try {
    const prompt = `Generate a comprehensive workflow adaptation guide for implementing a ${robotType} in a ${industry} business. Include:

1. Pre-implementation checklist
2. Staff training requirements
3. Process modification steps
4. Safety considerations
5. Timeline milestones

Format as a structured guide with clear sections.`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert in robotics implementation and workflow optimization. Provide detailed, actionable guidance.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.6,
    })

    return response.choices[0]?.message?.content || 'Guide generation temporarily unavailable.'
  } catch (error) {
    console.error('Error generating workflow guide:', error)
    return `# Workflow Implementation Guide for ${robotType}

## Pre-Implementation Checklist
- [ ] Assess current workspace layout
- [ ] Identify integration points
- [ ] Plan safety measures
- [ ] Budget for training and setup

## Staff Training Requirements
- Basic robot operation (2-3 days)
- Safety protocols (1 day)
- Maintenance procedures (1 day)
- Emergency procedures (0.5 day)

## Implementation Timeline
Week 1-2: Site preparation and installation
Week 3: Initial setup and configuration
Week 4: Staff training and testing
Week 5: Full deployment and monitoring

## Safety Considerations
- Install proper safety barriers
- Implement emergency stop procedures
- Train all staff on safety protocols
- Regular safety audits`
  }
}