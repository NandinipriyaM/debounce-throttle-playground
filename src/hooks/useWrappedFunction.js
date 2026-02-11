import { useCallback, useMemo, useRef } from 'react'
import { debounce, throttle } from 'lodash'

export const useWrappedFunction = (mode, delay, addLog) => {
  // Keep a ref to the latest addLog to avoid stale closures
  const addLogRef = useRef(addLog)
  addLogRef.current = addLog

  // Base function that logs execution
  const baseFunction = useCallback((value) => {
    addLogRef.current('executed', value)
  }, [])

  // Create wrapped function based on mode and delay
  const wrappedFunction = useMemo(() => {
    if (mode === 'none') {
      // No wrapping - execute immediately
      return baseFunction
    } else if (mode === 'debounce') {
      // Debounce - execute after inactivity
      return debounce(baseFunction, delay)
    } else if (mode === 'throttle') {
      // Throttle - execute at most once per delay
      return throttle(baseFunction, delay, { leading: true, trailing: true })
    }
    return baseFunction
  }, [mode, delay, baseFunction])

  return wrappedFunction
}