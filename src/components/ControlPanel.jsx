import React from 'react'
import { useWrappedFunction } from '../hooks/useWrappedFunction'

const ControlPanel = ({ 
  inputValue, 
  setInputValue, 
  mode, 
  setMode, 
  delay, 
  setDelay, 
  onReset,
  addLog 
}) => {
  const wrappedFunction = useWrappedFunction(mode, delay, addLog)

  const handleInputChange = (e) => {
    const value = e.target.value
    setInputValue(value)
    
    // Log raw input immediately
    addLog('raw', value)
    
    // Call wrapped function based on mode
    wrappedFunction(value)
  }

  return (
    <div 
      data-testid="control-panel" 
      className="glass rounded-2xl p-6 shadow-2xl border border-slate-700/50"
    >
      <h2 className="text-2xl font-display font-bold text-slate-100 mb-6 flex items-center gap-2">
        <span className="text-primary-400">⚙️</span>
        Control Panel
      </h2>
      
      <div className="space-y-6">
        {/* Text Input */}
        <div className="space-y-2">
          <label htmlFor="text-input" className="block text-sm font-medium text-slate-300 font-body">
            Type something to see the effects:
          </label>
          <input
            id="text-input"
            data-testid="text-input"
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Start typing..."
            className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-body"
          />
        </div>

        {/* Mode Selector */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-300 font-body">
            Execution Mode:
          </label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors">
              <input
                type="radio"
                data-testid="mode-selector-none"
                name="mode"
                value="none"
                checked={mode === 'none'}
                onChange={(e) => setMode(e.target.value)}
              />
              <div>
                <span className="text-slate-100 font-medium font-body">None</span>
                <p className="text-xs text-slate-400">Execute on every keystroke</p>
              </div>
            </label>
            
            <label className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors">
              <input
                type="radio"
                data-testid="mode-selector-debounce"
                name="mode"
                value="debounce"
                checked={mode === 'debounce'}
                onChange={(e) => setMode(e.target.value)}
              />
              <div>
                <span className="text-slate-100 font-medium font-body">Debounce</span>
                <p className="text-xs text-slate-400">Execute after typing stops</p>
              </div>
            </label>
            
            <label className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors">
              <input
                type="radio"
                data-testid="mode-selector-throttle"
                name="mode"
                value="throttle"
                checked={mode === 'throttle'}
                onChange={(e) => setMode(e.target.value)}
              />
              <div>
                <span className="text-slate-100 font-medium font-body">Throttle</span>
                <p className="text-xs text-slate-400">Execute at most once per interval</p>
              </div>
            </label>
          </div>
        </div>

        {/* Delay Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="delay-slider" className="text-sm font-medium text-slate-300 font-body">
              Delay:
            </label>
            <span 
              data-testid="delay-label" 
              className="text-lg font-display font-bold text-primary-400"
            >
              {delay}ms
            </span>
          </div>
          <input
            id="delay-slider"
            data-testid="delay-slider"
            type="range"
            min="0"
            max="2000"
            step="100"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 font-body">
            <span>0ms</span>
            <span>1000ms</span>
            <span>2000ms</span>
          </div>
        </div>

        {/* Reset Button */}
        <button
          data-testid="reset-button"
          onClick={onReset}
          className="w-full px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-accent-500/50 font-body"
        >
          Reset Everything
        </button>
      </div>
    </div>
  )
}

export default ControlPanel