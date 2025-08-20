import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Benchmark from './pages/Benchmark'
import Workflows from './pages/Workflows'
import Analytics from './pages/Analytics'
import Integrations from './pages/Integrations'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/benchmark" element={<Benchmark />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/integrations" element={<Integrations />} />
          </Routes>
        </AppShell>
      </Router>
    </AppProvider>
  )
}

export default App