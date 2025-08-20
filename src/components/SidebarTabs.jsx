import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Zap, GitBranch, TrendingUp, Plug } from 'lucide-react'

const navItems = [
  { path: '/', icon: BarChart3, label: 'Dashboard' },
  { path: '/benchmark', icon: Zap, label: 'Benchmark' },
  { path: '/workflows', icon: GitBranch, label: 'Workflows' },
  { path: '/analytics', icon: TrendingUp, label: 'Analytics' },
  { path: '/integrations', icon: Plug, label: 'Integrations' },
]

function SidebarTabs() {
  return (
    <aside className="w-64 bg-surface border-r border-gray-200 h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">AI Assembler</h2>
            <p className="text-xs text-text-secondary">Command Center</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                }`
              }
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}

export default SidebarTabs