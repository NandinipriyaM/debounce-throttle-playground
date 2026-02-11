import React, { useState, useCallback, useMemo, useEffect } from 'react'
import ControlPanel from './components/ControlPanel'
import LogPanel from './components/LogPanel'
import VisualizationPanel from './components/VisualizationPanel'
import EducationalPanels from './components/EducationalPanels'
import { getChartDataStructure } from './utils/chartHelpers'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [mode, setMode] = useState('none')
  const [delay, setDelay] = useState(500)
  const [logs, setLogs] = useState([])
  const [rawEvents, setRawEvents] = useState([])
  const [executedEvents, setExecutedEvents] = useState([])

  // Expose chart data to window for verification
  useEffect(() => {
    window.getChartData = () => getChartDataStructure(rawEvents, executedEvents)
  }, [rawEvents, executedEvents])

  const addLog = useCallback((type, value) => {
    const timestamp = Date.now()
    setLogs(prev => [...prev, { type, value, timestamp }])
    
    if (type === 'raw') {
      setRawEvents(prev => [...prev, { time: timestamp, value }])
    } else if (type === 'executed') {
      setExecutedEvents(prev => [...prev, { time: timestamp, value }])
    }
  }, [])

  const handleReset = useCallback(() => {
    setInputValue('')
    setLogs([])
    setRawEvents([])
    setExecutedEvents([])
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 grid-pattern">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-display font-bold gradient-text">
            Debounce & Throttle Playground
          </h1>
          <p className="mt-2 text-slate-400 font-body">
            Visualize and understand performance optimization techniques
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Educational Panels */}
        <EducationalPanels />

        {/* Control Panel */}
        <div className="mt-8">
          <ControlPanel
            inputValue={inputValue}
            setInputValue={setInputValue}
            mode={mode}
            setMode={setMode}
            delay={delay}
            setDelay={setDelay}
            onReset={handleReset}
            addLog={addLog}
          />
        </div>

        {/* Visualization and Logs Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visualization Panel */}
          <VisualizationPanel rawEvents={rawEvents} executedEvents={executedEvents} />
          
          {/* Log Panel */}
          <LogPanel logs={logs} />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-700 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-500 text-sm font-body">
            Built with React, Lodash, and Recharts • Open Source Educational Tool
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App