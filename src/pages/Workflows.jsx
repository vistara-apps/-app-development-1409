import React, { useState } from 'react'
import { Plus, Play, Edit, Trash2, GitBranch } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AlertMessage from '../components/AlertMessage'

function Workflows() {
  const { state, dispatch } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    description: '',
    modelId: '',
    prompt: ''
  })

  const handleCreateWorkflow = () => {
    if (!newWorkflow.name.trim() || !newWorkflow.modelId) return

    const workflow = {
      id: `wf_${Date.now()}`,
      name: newWorkflow.name,
      description: newWorkflow.description,
      steps: ['input', 'process', 'output'],
      modelId: newWorkflow.modelId,
      prompt: newWorkflow.prompt,
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD_WORKFLOW', payload: workflow })
    setNewWorkflow({ name: '', description: '', modelId: '', prompt: '' })
    setShowCreateModal(false)
  }

  const prebuiltSnippets = [
    {
      id: 'snippet_1',
      name: 'Text Summarization',
      description: 'Summarize long articles and documents',
      prompt: 'Please provide a concise summary of the following text, highlighting the key points:\n\n{input}',
      category: 'Content'
    },
    {
      id: 'snippet_2',
      name: 'Code Review',
      description: 'Review code for best practices and potential issues',
      prompt: 'Please review the following code for best practices, potential bugs, and suggest improvements:\n\n{input}',
      category: 'Development'
    },
    {
      id: 'snippet_3',
      name: 'Language Translation',
      description: 'Translate text between languages',
      prompt: 'Translate the following text to {target_language}:\n\n{input}',
      category: 'Language'
    },
    {
      id: 'snippet_4',
      name: 'Email Generation',
      description: 'Generate professional emails based on context',
      prompt: 'Write a professional email with the following context:\n\nTone: {tone}\nPurpose: {purpose}\nDetails: {input}',
      category: 'Communication'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">AI Workflows</h2>
          <p className="text-text-secondary mt-1">Create and manage your AI-powered workflow snippets</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Quick Start Snippets */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Quick Start Snippets</h3>
        <p className="text-text-secondary mb-6">
          Pre-built, context-aware AI prompts for common tasks. Click to customize and add to your workflows.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prebuiltSnippets.map(snippet => (
            <div key={snippet.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-text-primary">{snippet.name}</h4>
                  <p className="text-sm text-text-secondary">{snippet.description}</p>
                </div>
                <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
                  {snippet.category}
                </span>
              </div>
              
              <div className="bg-gray-50 rounded-md p-3 mb-3">
                <pre className="text-xs text-text-primary whitespace-pre-wrap">
                  {snippet.prompt.length > 100 ? snippet.prompt.substring(0, 100) + '...' : snippet.prompt}
                </pre>
              </div>
              
              <button
                onClick={() => {
                  setNewWorkflow({
                    name: snippet.name,
                    description: snippet.description,
                    modelId: '',
                    prompt: snippet.prompt
                  })
                  setShowCreateModal(true)
                }}
                className="text-primary hover:text-primary/80 text-sm font-medium"
              >
                Use This Snippet →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* User Workflows */}
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Your Workflows</h3>
        
        {state.workflows.length === 0 ? (
          <AlertMessage variant="info">
            You haven't created any workflows yet. Start by using one of the quick start snippets above or create a custom workflow.
          </AlertMessage>
        ) : (
          <div className="space-y-4">
            {state.workflows.map(workflow => {
              const model = state.integrations.find(int => int.id === workflow.modelId)
              return (
                <div key={workflow.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <GitBranch className="w-4 h-4 text-accent" />
                        <h4 className="font-semibold text-text-primary">{workflow.name}</h4>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">{workflow.description}</p>
                      {model && (
                        <p className="text-xs text-text-secondary">
                          Model: <span className="font-medium">{model.modelName}</span>
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-text-secondary hover:text-primary transition-colors">
                        <Play size={16} />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-primary transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-xs text-text-secondary">
                    Created: {new Date(workflow.createdAt).toLocaleDateString()}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Create Workflow Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Create New Workflow</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Workflow Name
                  </label>
                  <input
                    type="text"
                    value={newWorkflow.name}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Enter workflow name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={newWorkflow.description}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Brief description of this workflow"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    AI Model
                  </label>
                  <select
                    value={newWorkflow.modelId}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, modelId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select an AI model</option>
                    {state.integrations.map(integration => (
                      <option key={integration.id} value={integration.id}>
                        {integration.modelName}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Prompt Template
                  </label>
                  <textarea
                    value={newWorkflow.prompt}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, prompt: e.target.value }))}
                    className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                    placeholder="Enter your prompt template. Use {input} for user input placeholders."
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    Use {'{input}'} for dynamic content that users will provide when running this workflow.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateWorkflow}
                  disabled={!newWorkflow.name.trim() || !newWorkflow.modelId}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Workflow
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Workflows