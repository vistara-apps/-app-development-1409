import React from 'react'
import { Clock, DollarSign, Activity } from 'lucide-react'
import { cn } from '../utils/cn'

function AIModelCard({ integration, variant = 'default', className }) {
  const isCompact = variant === 'compact'
  
  return (
    <div className={cn(
      'bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-shadow',
      isCompact && 'p-4',
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className={cn(
            'font-semibold text-text-primary',
            isCompact ? 'text-lg' : 'text-xl'
          )}>
            {integration.modelName}
          </h3>
          <p className="text-sm text-text-secondary capitalize">{integration.provider}</p>
        </div>
        <div className={cn(
          'px-2 py-1 rounded-md text-xs font-medium',
          integration.status === 'connected' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        )}>
          {integration.status}
        </div>
      </div>

      {!isCompact && (
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Activity className="w-4 h-4 text-accent mr-1" />
              <span className="text-sm font-medium text-text-secondary">Calls</span>
            </div>
            <p className="text-lg font-semibold text-text-primary">
              {integration.usageStats.totalCalls}
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <DollarSign className="w-4 h-4 text-accent mr-1" />
              <span className="text-sm font-medium text-text-secondary">Cost</span>
            </div>
            <p className="text-lg font-semibold text-text-primary">
              ${integration.usageStats.totalCost}
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-4 h-4 text-accent mr-1" />
              <span className="text-sm font-medium text-text-secondary">Avg Time</span>
            </div>
            <p className="text-lg font-semibold text-text-primary">
              {integration.usageStats.avgResponseTime}s
            </p>
          </div>
        </div>
      )}

      <div className="text-xs text-text-secondary">
        Last used: {new Date(integration.lastUsed).toLocaleDateString()}
      </div>
    </div>
  )
}

export default AIModelCard