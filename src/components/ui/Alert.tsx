import { ReactNode } from 'react'
import { AlertTriangle, Info, CheckCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

interface AlertProps {
  children: ReactNode
  variant?: 'info' | 'warning' | 'danger' | 'success'
  title?: string
}

const Alert = ({ children, variant = 'info', title }: AlertProps) => {
  const variants = {
    info: {
      container: 'bg-blue-50 border-blue-200 text-blue-800',
      icon: Info,
      iconColor: 'text-blue-500'
    },
    warning: {
      container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      icon: AlertTriangle,
      iconColor: 'text-yellow-500'
    },
    danger: {
      container: 'bg-red-50 border-red-200 text-red-800',
      icon: AlertTriangle,
      iconColor: 'text-red-500'
    },
    success: {
      container: 'bg-green-50 border-green-200 text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-500'
    }
  }

  const { container, icon: Icon, iconColor } = variants[variant]

  return (
    <div className={cn('rounded-md border p-4', container)}>
      <div className="flex">
        <Icon className={cn('h-5 w-5 mt-0.5 mr-3', iconColor)} />
        <div className="flex-1">
          {title && (
            <h3 className="text-sm font-medium mb-1">{title}</h3>
          )}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}

export default Alert