import React from 'react'
import { useLocation } from 'react-router-dom'
import SidebarTabs from './SidebarTabs'
import Header from './Header'

function AppShell({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex">
        <SidebarTabs />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6">
            <div className="container">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppShell