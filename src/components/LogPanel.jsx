import React, { useRef, useEffect } from 'react'

const LogPanel = ({ logs }) => {
  const logContainerRef = useRef(null)

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      fractionalSecondDigits: 3
    })
  }

  return (
    <div 
      data-testid="log-panel" 
      className="glass rounded-2xl p-6 shadow-2xl border border-slate-700/50 h-[500px] flex flex-col"
    >
      <h2 className="text-2xl font-display font-bold text-slate-100 mb-4 flex items-center gap-2">
        <span className="text-accent-400">📋</span>
        Event Log
      </h2>
      
      <div 
        ref={logContainerRef}
        data-testid="log-output" 
        className="flex-1 overflow-y-auto space-y-2 pr-2"
      >
        {logs.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500 text-sm font-body italic">
              Start typing to see events...
            </p>
          </div>
        ) : (
          logs.map((log, index) => (
            <div
              key={`${log.type}-${log.timestamp}-${index}`}
              data-testid={log.type === 'raw' ? 'log-entry-raw' : 'log-entry-executed'}
              className={`p-3 rounded-lg border animate-slide-up ${
                log.type === 'raw'
                  ? 'bg-primary-900/30 border-primary-500/30'
                  : 'bg-accent-900/30 border-accent-500/50 pulse-glow'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-display font-bold uppercase tracking-wider ${
                      log.type === 'raw' ? 'text-primary-400' : 'text-accent-400'
                    }`}>
                      {log.type === 'raw' ? '📥 Raw Input' : '⚡ Function Executed'}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm font-body break-all">
                    {log.value || '(empty)'}
                  </p>
                </div>
                <time className="text-xs text-slate-500 font-mono whitespace-nowrap">
                  {formatTimestamp(log.timestamp)}
                </time>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default LogPanel