import React, { useState } from 'react'
import { Plus, Check, X, Trash2, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ApiKeyInput from '../components/ApiKeyInput'
import AlertMessage from '../components/AlertMessage'

function Integrations() {
  const { state, dispatch } = useApp()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newIntegration, setNewIntegration] = useState({
    provider: '',
    modelName: '',
    apiKey: ''
  })
  const [isValidating, setIsValidating] = useState(false)

  const availableProviders = [
    {
      id: 'openai',
      name: 'OpenAI',
      models: ['GPT-4', 'GPT-3.5 Turbo', 'GPT-4 Turbo'],
      description: 'Access to ChatGPT and other OpenAI models',
      website: 'https://platform.openai.com'
    },
    {
      id: 'anthropic',
      name: 'Anthropic',
      models: ['Claude-3 Opus', 'Claude-3 Sonnet', 'Claude-3 Haiku'],
      description: 'Constitutional AI with safety focus',
      website: 'https://console.anthropic.com'
    },
    {
      id: 'google',
      name: 'Google AI',
      models: ['Gemini Pro', 'Gemini Ultra', 'PaLM 2'],
      description: 'Google\'s latest AI models',
      website: 'https://ai.google.dev'
    },
    {
      id: 'cohere',
      name: 'Cohere',
      models: ['Command', 'Command Light', 'Command R'],
      description: 'Enterprise-focused language models',
      website: 'https://cohere.com'
    }
  ]

  const handleAddIntegration = async () => {
    if (!newIntegration.provider || !newIntegration.modelName || !newIntegration.apiKey.trim()) {
      return
    }

    setIsValidating(true)
    
    // Simulate API key validation
    setTimeout(() => {
      const integration = {
        id: `int_${Date.now()}`,
        modelName: `${newIntegration.provider} ${newIntegration.modelName}`,
        provider: newIntegration.provider,
        status: 'connected',
        apiKey: newIntegration.apiKey.substring(0, 8) + '***',
        usageStats: {
          totalCalls: 0,
          totalCost: 0,
          avgResponseTime: 0
        },
        lastUsed: new Date().toISOString()
      }

      dispatch({ type: 'ADD_INTEGRATION', payload: integration })
      setNewIntegration({ provider: '', modelName: '', apiKey: '' })
      setShowAddModal(false)
      setIsValidating(false)
    }, 2000)
  }

  const handleRemoveIntegration = (integrationId) => {
    // Implementation for removing integration would go here
    console.log('Remove integration:', integrationId)
  }

  const handleTestConnection = (integrationId) => {
    // Implementation for testing connection would go here
    console.log('Test connection:', integrationId)
  }

  const selectedProvider = availableProviders.find(p => p.id === newIntegration.provider)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">AI Model Integrations</h2>
          <p className="text-text-secondary mt-1">Connect and manage your AI model providers</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} />
          <span>Add Integration</span>
        </button>
      </div>

      {/* Current Integrations */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Connected Models</h3>
        
        {state.integrations.length === 0 ? (
          <AlertMessage variant="info">
            No AI models connected yet. Add your first integration to get started with benchmarking and workflows.
          </AlertMessage>
        ) : (
          <div className="space-y-4">
            {state.integrations.map(integration => (
              <div key={integration.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      integration.status === 'connected' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    
                    <div>
                      <h4 className="font-semibold text-text-primary">{integration.modelName}</h4>
                      <p className="text-sm text-text-secondary capitalize">
                        {integration.provider} • API Key: {integration.apiKey}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-md text-sm font-medium ${
                      integration.status === 'connected' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {integration.status}
                    </span>
                    
                    <button
                      onClick={() => handleTestConnection(integration.id)}
                      className="p-2 text-text-secondary hover:text-primary transition-colors"
                      title="Test Connection"
                    >
                      <RefreshCw size={16} />
                    </button>
                    
                    <button
                      onClick={() => handleRemoveIntegration(integration.id)}
                      className="p-2 text-text-secondary hover:text-red-600 transition-colors"
                      title="Remove Integration"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Total Calls:</span>
                    <span className="ml-2 font-medium text-text-primary">{integration.usageStats.totalCalls}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Total Cost:</span>
                    <span className="ml-2 font-medium text-text-primary">${integration.usageStats.totalCost.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Last Used:</span>
                    <span className="ml-2 font-medium text-text-primary">
                      {new Date(integration.lastUsed).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Providers */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Available Providers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableProviders.map(provider => {
            const isConnected = state.integrations.some(int => int.provider === provider.id)
            
            return (
              <div key={provider.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-text-primary">{provider.name}</h4>
                    <p className="text-sm text-text-secondary">{provider.description}</p>
                  </div>
                  
                  {isConnected && (
                    <span className="flex items-center space-x-1 text-green-600 text-sm">
                      <Check size={14} />
                      <span>Connected</span>
                    </span>
                  )}
                </div>
                
                <div className="mb-3">
                  <p className="text-xs text-text-secondary mb-1">Available Models:</p>
                  <div className="flex flex-wrap gap-1">
                    {provider.models.map(model => (
                      <span key={model} className="px-2 py-1 bg-gray-100 text-xs text-text-primary rounded">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <a
                    href={provider.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-primary/80"
                  >
                    Get API Key →
                  </a>
                  
                  <button
                    onClick={() => {
                      setNewIntegration({ ...newIntegration, provider: provider.id })
                      setShowAddModal(true)
                    }}
                    className="text-sm bg-primary text-white px-3 py-1 rounded hover:bg-primary/90 transition-colors"
                  >
                    Connect
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add Integration Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg shadow-xl max-w-lg w-full">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Add New Integration</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Provider
                  </label>
                  <select
                    value={newIntegration.provider}
                    onChange={(e) => setNewIntegration(prev => ({ ...prev, provider: e.target.value, modelName: '' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select a provider</option>
                    {availableProviders.map(provider => (
                      <option key={provider.id} value={provider.id}>
                        {provider.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                {selectedProvider && (
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Model
                    </label>
                    <select
                      value={newIntegration.modelName}
                      onChange={(e) => setNewIntegration(prev => ({ ...prev, modelName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                    >
                      <option value="">Select a model</option>
                      {selectedProvider.models.map(model => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                
                <ApiKeyInput
                  label="API Key"
                  value={newIntegration.apiKey}
                  onChange={(value) => setNewIntegration(prev => ({ ...prev, apiKey: value }))}
                  placeholder="Enter your API key"
                />
                
                {selectedProvider && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Getting Started:</strong> Visit{' '}
                      <a href={selectedProvider.website} target="_blank" rel="noopener noreferrer" className="underline">
                        {selectedProvider.website}
                      </a>{' '}
                      to create an account and generate your API key.
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                  disabled={isValidating}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddIntegration}
                  disabled={!newIntegration.provider || !newIntegration.modelName || !newIntegration.apiKey.trim() || isValidating}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isValidating ? 'Validating...' : 'Add Integration'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Integrations