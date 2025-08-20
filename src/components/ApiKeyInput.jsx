import React, { useState } from 'react'
import { Eye, EyeOff, Key } from 'lucide-react'
import { cn } from '../utils/cn'

function ApiKeyInput({ 
  label, 
  value, 
  onChange, 
  placeholder = 'Enter your API key',
  className 
}) {
  const [showKey, setShowKey] = useState(false)

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Key className="h-4 w-4 text-text-secondary" />
        </div>
        <input
          type={showKey ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary text-sm"
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
          onClick={() => setShowKey(!showKey)}
        >
          {showKey ? (
            <EyeOff className="h-4 w-4 text-text-secondary hover:text-text-primary" />
          ) : (
            <Eye className="h-4 w-4 text-text-secondary hover:text-text-primary" />
          )}
        </button>
      </div>
    </div>
  )
}

export default ApiKeyInput