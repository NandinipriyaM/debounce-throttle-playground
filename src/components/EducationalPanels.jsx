import React from 'react'

const EducationalPanels = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Debounce Explanation */}
      <div 
        data-testid="debounce-explanation" 
        className="glass rounded-2xl p-6 shadow-xl border border-slate-700/50"
      >
        <div className="flex items-start gap-3 mb-4">
          <span className="text-3xl">⏱️</span>
          <div>
            <h3 className="text-xl font-display font-bold text-primary-400 mb-2">
              What is Debouncing?
            </h3>
            <div className="space-y-3 text-slate-300 font-body text-sm leading-relaxed">
              <p>
                Debouncing is a technique that <strong>delays function execution</strong> until 
                after a specified period of inactivity. It groups rapid, sequential events into 
                a single function call.
              </p>
              <p>
                When you debounce a function, it will only execute <strong>after the user stops 
                triggering events</strong> for the specified delay period.
              </p>
              <div className="bg-slate-800/50 rounded-lg p-3 mt-3">
                <p className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-wide">
                  Common Use Cases:
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Search autocomplete (wait for user to stop typing)</li>
                  <li>Form validation (validate after user finishes input)</li>
                  <li>Save drafts automatically (save when user pauses)</li>
                  <li>Window resize handlers (adjust layout after resizing stops)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Throttle Explanation */}
      <div 
        data-testid="throttle-explanation" 
        className="glass rounded-2xl p-6 shadow-xl border border-slate-700/50"
      >
        <div className="flex items-start gap-3 mb-4">
          <span className="text-3xl">🚦</span>
          <div>
            <h3 className="text-xl font-display font-bold text-accent-400 mb-2">
              What is Throttling?
            </h3>
            <div className="space-y-3 text-slate-300 font-body text-sm leading-relaxed">
              <p>
                Throttling is a technique that <strong>limits function execution rate</strong>. 
                It ensures a function runs at most once per specified time interval, regardless 
                of how many times the event is triggered.
              </p>
              <p>
                When you throttle a function, it will execute <strong>immediately on the first 
                call</strong>, then ignore subsequent calls until the delay period has passed.
              </p>
              <div className="bg-slate-800/50 rounded-lg p-3 mt-3">
                <p className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-wide">
                  Common Use Cases:
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Scroll event handlers (update UI during scrolling)</li>
                  <li>Mouse move tracking (limit position updates)</li>
                  <li>Button click prevention (prevent rapid clicking)</li>
                  <li>API rate limiting (control request frequency)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EducationalPanels