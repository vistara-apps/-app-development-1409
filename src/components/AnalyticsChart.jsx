import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['hsl(240, 80%, 50%)', 'hsl(170, 70%, 45%)', 'hsl(45, 90%, 55%)', 'hsl(0, 70%, 55%)']

function AnalyticsChart({ variant = 'line', data, title, xKey = 'name', yKey = 'value' }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
        <div className="h-64 flex items-center justify-center text-text-secondary">
          No data available
        </div>
      </div>
    )
  }

  const renderChart = () => {
    switch (variant) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={xKey} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey={yKey} fill="hsl(240, 80%, 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={yKey}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )
      
      default: // line
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={xKey} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey={yKey} 
                stroke="hsl(240, 80%, 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(240, 80%, 50%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )
    }
  }

  return (
    <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
      {renderChart()}
    </div>
  )
}

export default AnalyticsChart