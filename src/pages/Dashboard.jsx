import React from 'react'
import { Plus, TrendingUp, Clock, DollarSign } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AIModelCard from '../components/AIModelCard'
import AnalyticsChart from '../components/AnalyticsChart'
import AlertMessage from '../components/AlertMessage'

function Dashboard() {
  const { state } = useApp()

  // Mock data for charts
  const usageData = [
    { name: 'Mon', value: 12 },
    { name: 'Tue', value: 19 },
    { name: 'Wed', value: 15 },
    { name: 'Thu', value: 25 },
    { name: 'Fri', value: 22 },
    { name: 'Sat', value: 18 },
    { name: 'Sun', value: 16 },
  ]

  const modelUsageData = state.integrations.map(int => ({
    name: int.modelName.split(' ')[0],
    value: int.usageStats.totalCalls
  }))

  const totalCalls = state.integrations.reduce((sum, int) => sum + int.usageStats.totalCalls, 0)
  const totalCost = state.integrations.reduce((sum, int) => sum + int.usageStats.totalCost, 0)
  const avgResponseTime = state.integrations.reduce((sum, int) => sum + int.usageStats.avgResponseTime, 0) / state.integrations.length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total API Calls</p>
              <p className="text-3xl font-bold text-text-primary">{totalCalls}</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Cost</p>
              <p className="text-3xl font-bold text-text-primary">${totalCost.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-accent/10 rounded-lg">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Avg Response Time</p>
              <p className="text-3xl font-bold text-text-primary">{avgResponseTime.toFixed(1)}s</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <AlertMessage variant="info" title="Quick Start">
        Connect more AI models to get comprehensive benchmarking data and optimize your workflows.
      </AlertMessage>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart 
          variant="line" 
          data={usageData} 
          title="Weekly Usage Trend" 
          xKey="name" 
          yKey="value" 
        />
        <AnalyticsChart 
          variant="pie" 
          data={modelUsageData} 
          title="Usage by Model" 
          xKey="name" 
          yKey="value" 
        />
      </div>

      {/* Connected Models */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">Connected AI Models</h2>
          <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            <span>Add Model</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {state.integrations.map(integration => (
            <AIModelCard key={integration.id} integration={integration} />
          ))}
        </div>
      </div>

      {/* Recent Workflows */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Recent Workflows</h2>
        <div className="space-y-4">
          {state.workflows.slice(0, 3).map(workflow => (
            <div key={workflow.id} className="bg-surface rounded-lg border border-gray-200 p-4 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-text-primary">{workflow.name}</h3>
                  <p className="text-sm text-text-secondary">{workflow.description}</p>
                </div>
                <div className="text-xs text-text-secondary">
                  {new Date(workflow.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard