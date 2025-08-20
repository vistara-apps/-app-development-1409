import React, { useState } from 'react'
import { Play, Plus, BarChart3 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AnalyticsChart from '../components/AnalyticsChart'
import AlertMessage from '../components/AlertMessage'

function Benchmark() {
  const { state, dispatch } = useApp()
  const [selectedModels, setSelectedModels] = useState([])
  const [testInput, setTestInput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState(null)

  const handleModelSelection = (modelId) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    )
  }

  const runBenchmark = async () => {
    if (!testInput.trim() || selectedModels.length < 2) {
      return
    }

    setIsRunning(true)
    
    // Simulate API calls and benchmarking
    setTimeout(() => {
      const mockResults = selectedModels.map(modelId => {
        const model = state.integrations.find(int => int.id === modelId)
        return {
          modelId,
          modelName: model.modelName,
          score: Math.random() * 3 + 7, // 7-10 score
          responseTime: Math.random() * 2 + 1, // 1-3 seconds
          cost: Math.random() * 0.05 + 0.01, // $0.01-$0.06
          output: `Sample response from ${model.modelName} for the input: "${testInput.substring(0, 50)}..."`
        }
      })

      setResults(mockResults)
      setIsRunning(false)

      // Add to benchmarks
      const newBenchmark = {
        id: `bench_${Date.now()}`,
        taskName: 'Custom Benchmark',
        results: mockResults,
        timestamp: new Date().toISOString()
      }
      dispatch({ type: 'ADD_BENCHMARK', payload: newBenchmark })
    }, 3000)
  }

  const chartData = results ? results.map(r => ({
    name: r.modelName.split(' ')[0],
    score: r.score,
    time: r.responseTime,
    cost: r.cost * 100 // Convert to cents for better visualization
  })) : []

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Performance Benchmarking</h2>
        <p className="text-text-secondary mb-6">
          Compare AI models side-by-side on specific tasks to make informed decisions about which model works best for your use case.
        </p>

        {/* Model Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-3">Select Models to Compare</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.integrations.map(integration => (
              <label key={integration.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedModels.includes(integration.id)}
                  onChange={() => handleModelSelection(integration.id)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <div className="flex-1">
                  <div className="font-medium text-text-primary">{integration.modelName}</div>
                  <div className="text-sm text-text-secondary">{integration.provider}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Test Input */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-3">Test Input</h3>
          <textarea
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Enter your test prompt or input text here..."
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
          />
        </div>

        {/* Run Benchmark */}
        <div className="flex items-center space-x-4">
          <button
            onClick={runBenchmark}
            disabled={isRunning || selectedModels.length < 2 || !testInput.trim()}
            className="flex items-center space-x-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play size={16} />
            <span>{isRunning ? 'Running Benchmark...' : 'Run Benchmark'}</span>
          </button>
          
          {selectedModels.length < 2 && (
            <p className="text-sm text-text-secondary">Select at least 2 models to compare</p>
          )}
        </div>
      </div>

      {/* Results */}
      {isRunning && (
        <AlertMessage variant="info" title="Running Benchmark">
          Please wait while we test your prompt across the selected AI models. This may take a few moments.
        </AlertMessage>
      )}

      {results && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnalyticsChart 
              variant="bar" 
              data={chartData} 
              title="Quality Score" 
              xKey="name" 
              yKey="score" 
            />
            <AnalyticsChart 
              variant="bar" 
              data={chartData} 
              title="Response Time (s)" 
              xKey="name" 
              yKey="time" 
            />
            <AnalyticsChart 
              variant="bar" 
              data={chartData} 
              title="Cost (cents)" 
              xKey="name" 
              yKey="cost" 
            />
          </div>

          <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Detailed Results</h3>
            <div className="space-y-4">
              {results.map(result => (
                <div key={result.modelId} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-text-primary">{result.modelName}</h4>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-text-secondary">Score: <span className="font-medium text-text-primary">{result.score.toFixed(1)}/10</span></span>
                      <span className="text-text-secondary">Time: <span className="font-medium text-text-primary">{result.responseTime.toFixed(2)}s</span></span>
                      <span className="text-text-secondary">Cost: <span className="font-medium text-text-primary">${result.cost.toFixed(3)}</span></span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-md p-3">
                    <p className="text-sm text-text-primary">{result.output}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Previous Benchmarks */}
      {state.benchmarks.length > 0 && (
        <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Previous Benchmarks</h3>
          <div className="space-y-3">
            {state.benchmarks.map(benchmark => (
              <div key={benchmark.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-text-primary">{benchmark.taskName}</h4>
                  <p className="text-sm text-text-secondary">
                    {benchmark.results.length} models compared
                  </p>
                </div>
                <div className="text-sm text-text-secondary">
                  {new Date(benchmark.timestamp).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Benchmark