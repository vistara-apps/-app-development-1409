import React from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, Settings, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

const pageNames = {
  '/': 'Dashboard',
  '/benchmark': 'Performance Benchmark',
  '/workflows': 'AI Workflows',
  '/analytics': 'Usage Analytics',
  '/integrations': 'Integrations'
}

function Header() {
  const location = useLocation()
  const { state } = useApp()
  const currentPage = pageNames[location.pathname] || 'AI Assembler'

  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">{currentPage}</h1>
          <p className="text-sm text-text-secondary mt-1">Your AI Command Center</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-text-primary">{state.user.email}</p>
            <p className="text-xs text-accent font-medium uppercase">{state.user.subscriptionPlan} Plan</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-gray-50">
              <Bell size={20} />
            </button>
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-gray-50">
              <Settings size={20} />
            </button>
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-gray-50">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header