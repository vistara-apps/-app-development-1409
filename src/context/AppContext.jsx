import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: 'user_1',
    email: 'user@example.com',
    subscriptionPlan: 'pro'
  },
  integrations: [
    {
      id: 'int_1',
      modelName: 'OpenAI GPT-4',
      provider: 'openai',
      status: 'connected',
      apiKey: 'sk-***',
      usageStats: {
        totalCalls: 156,
        totalCost: 24.50,
        avgResponseTime: 2.3
      },
      lastUsed: new Date().toISOString()
    },
    {
      id: 'int_2', 
      modelName: 'Anthropic Claude-3',
      provider: 'anthropic',
      status: 'connected',
      apiKey: 'sk-ant-***',
      usageStats: {
        totalCalls: 89,
        totalCost: 15.30,
        avgResponseTime: 1.8
      },
      lastUsed: new Date(Date.now() - 86400000).toISOString()
    }
  ],
  workflows: [
    {
      id: 'wf_1',
      name: 'Content Summarization',
      description: 'Summarize long articles using optimized prompts',
      steps: ['input_text', 'summarize', 'output_summary'],
      modelId: 'int_1',
      createdAt: new Date().toISOString()
    },
    {
      id: 'wf_2',
      name: 'Code Review Assistant',
      description: 'Review code for best practices and bugs',
      steps: ['input_code', 'analyze', 'provide_feedback'],
      modelId: 'int_2',
      createdAt: new Date(Date.now() - 172800000).toISOString()
    }
  ],
  benchmarks: [
    {
      id: 'bench_1',
      taskName: 'Text Summarization',
      results: [
        { modelId: 'int_1', score: 8.5, responseTime: 2.3, cost: 0.024 },
        { modelId: 'int_2', score: 8.7, responseTime: 1.8, cost: 0.018 }
      ],
      timestamp: new Date().toISOString()
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_INTEGRATION':
      return {
        ...state,
        integrations: [...state.integrations, action.payload]
      }
    case 'UPDATE_INTEGRATION':
      return {
        ...state,
        integrations: state.integrations.map(int => 
          int.id === action.payload.id ? { ...int, ...action.payload } : int
        )
      }
    case 'ADD_WORKFLOW':
      return {
        ...state,
        workflows: [...state.workflows, action.payload]
      }
    case 'ADD_BENCHMARK':
      return {
        ...state,
        benchmarks: [...state.benchmarks, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}