interface ProgressProps {
  value: number
  max?: number
  className?: string
  variant?: 'linear'
}

const Progress = ({ value, max = 100, className, variant = 'linear' }: ProgressProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={`w-full bg-muted rounded-full h-2 ${className}`}>
      <div
        className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default Progress