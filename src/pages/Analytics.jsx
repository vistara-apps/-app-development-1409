import React, { useState } from 'react'
import { Calendar, Download, Filter } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AnalyticsChart from '../components/AnalyticsChart'

function Analytics() {
  const { state } = useApp()
  const [timeFilter, setTimeFilter] = useState('7d')
  const [modelFilter, setModelFilter] = useState('all')

  // Mock time series data
  const usageOverTime = [
    { name: 'Week 1', calls: 45, cost: 12.5 },
    { name: 'Week 2', calls: 52, cost: 15.2 },
    { name: 'Week 3', calls: 38, cost: 9.8 },
    { name: 'Week 4', calls: 71, cost: 18.9 },
  ]

  const costBreakdown = state.integrations.map(int => ({
    name: int.modelName.split(' ')[0],
    value: int.usageStats.totalCost
  }))

  const performanceMetrics = state.integrations.map(int => ({
    name: int.modelName.split(' ')[0],
    responseTime: int.usageStats.avgResponseTime,
    calls: int.usageStats.totalCalls,
    efficiency: (int.usageStats.totalCalls / int.usageStats.totalCost).toFixed(1)
  }))

  const totalMetrics = {
    totalCalls: state.integrations.reduce((sum, int) => sum + int.usageStats.totalCalls, 0),
    totalCost: state.integrations.reduce((sum, int) => sum + int.usageStats.totalCost, 0),
    avgResponseTime: state.integrations.reduce((sum, int) => sum + int.usageStats.avgResponseTime, 0) / state.integrations.length,
    costPerCall: 0
  }
  totalMetrics.costPerCall = totalMetrics.totalCost / totalMetrics.totalCalls

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filters */}
      <div className="bg-surface rounded-lg border border-gray-200 p-4 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">Usage Analytics & Cost Tracking</h2>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-text-secondary" />
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-text-secondary" />
              <select
                value={modelFilter}
                onChange={(e) => setModelFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="all">All Models</option>
                {state.integrations.map(int => (
                  <option key={int.id} value={int.id}>{int.modelName}</option>
                ))}
              </select>
            </div>
            
            <button className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors">
              <Download size={16} />
              <span className="text-sm">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-sm font-medium text-text-secondary mb-1">Total API Calls</h3>
          <p className="text-3xl font-bold text-text-primary">{totalMetrics.totalCalls.toLocaleString()}</p>
          <p className="text-xs text-green-600 mt-1">↑ 12% from last period</p>
        </div>
        
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-sm font-medium text-text-secondary mb-1">Total Cost</h3>
          <p className="text-3xl font-bold text-text-primary">${totalMetrics.totalCost.toFixed(2)}</p>
          <p className="text-xs text-red-600 mt-1">↑ 8% from last period</p>
        </div>
        
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-sm font-medium text-text-secondary mb-1">Avg Response Time</h3>
          <p className="text-3xl font-bold text-text-primary">{totalMetrics.avgResponseTime.toFixed(1)}s</p>
          <p className="text-xs text-green-600 mt-1">↓ 5% from last period</p>
        </div>
        
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-sm font-medium text-text-secondary mb-1">Cost per Call</h3>
          <p className="text-3xl font-bold text-text-primary">${totalMetrics.costPerCall.toFixed(3)}</p>
          <p className="text-xs text-green-600 mt-1">↓ 3% from last period</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart 
          variant="line" 
          data={usageOverTime} 
          title="Usage Trend" 
          xKey="name" 
          yKey="calls" 
        />
        <AnalyticsChart 
          variant="line" 
          data={usageOverTime} 
          title="Cost Trend" 
          xKey="name" 
          yKey="cost" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart 
          variant="pie" 
          data={costBreakdown} 
          title="Cost Distribution by Model" 
          xKey="name" 
          yKey="value" 
        />
        <AnalyticsChart 
          variant="bar" 
          data={performanceMetrics} 
          title="Response Time by Model" 
          xKey="name" 
          yKey="responseTime" 
        />
      </div>

      {/* Detailed Breakdown */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Model Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Model</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Total Calls</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Total Cost</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Avg Response Time</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Cost per Call</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Efficiency Score</th>
              </tr>
            </thead>
            <tbody>
              {state.integrations.map(integration => {
                const costPerCall = integration.usageStats.totalCost / integration.usageStats.totalCalls
                const efficiencyScore = (integration.usageStats.totalCalls / integration.usageStats.totalCost / integration.usageStats.avgResponseTime * 10).toFixed(1)
                
                return (
                  <tr key={integration.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-text-primary">{integration.modelName}</div>
                        <div className="text-sm text-text-secondary capitalize">{integration.provider}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-primary">{integration.usageStats.totalCalls}</td>
                    <td className="py-3 px-4 text-text-primary">${integration.usageStats.totalCost.toFixed(2)}</td>
                    <td className="py-3 px-4 text-text-primary">{integration.usageStats.avgResponseTime}s</td>
                    <td className="py-3 px-4 text-text-primary">${costPerCall.toFixed(3)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-accent/10 text-accent text-sm font-medium rounded">
                        {efficiencyScore}/10
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Optimization Recommendations */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Optimization Recommendations</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <h4 className="font-medium text-blue-800">Cost Optimization</h4>
              <p className="text-sm text-blue-700">
                Consider using Claude-3 for text analysis tasks as it offers 15% lower cost per call compared to GPT-4 with similar quality.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <h4 className="font-medium text-green-800">Performance Boost</h4>
              <p className="text-sm text-green-700">
                Your Claude-3 integration shows 22% faster response times. Consider routing time-sensitive workflows through this model.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <h4 className="font-medium text-yellow-800">Usage Pattern</h4>
              <p className="text-sm text-yellow-700">
                You're approaching your monthly quota. Consider upgrading to the Enterprise plan for unlimited usage and priority support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics