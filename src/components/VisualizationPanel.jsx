import React, { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const VisualizationPanel = ({ rawEvents, executedEvents }) => {
  const chartData = useMemo(() => {
    // Combine and sort all events by time
    const allEvents = [
      ...rawEvents.map(e => ({ ...e, type: 'raw' })),
      ...executedEvents.map(e => ({ ...e, type: 'executed' }))
    ].sort((a, b) => a.time - b.time)

    if (allEvents.length === 0) return []

    const startTime = allEvents[0].time

    // Create data points for the chart
    return allEvents.map(event => ({
      time: event.time - startTime, // Relative time in ms
      rawCount: event.type === 'raw' ? 1 : 0,
      executedCount: event.type === 'executed' ? 1 : 0,
      value: event.value,
      absoluteTime: event.time
    }))
  }, [rawEvents, executedEvents])

  // Calculate cumulative counts for better visualization
  const cumulativeData = useMemo(() => {
    let rawTotal = 0
    let executedTotal = 0

    return chartData.map(point => {
      rawTotal += point.rawCount
      executedTotal += point.executedCount
      return {
        ...point,
        rawTotal,
        executedTotal
      }
    })
  }, [chartData])

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-slate-300 text-sm font-body mb-1">
            <span className="font-semibold">Time:</span> {data.time}ms
          </p>
          <p className="text-primary-400 text-sm font-body mb-1">
            <span className="font-semibold">Raw Events:</span> {data.rawTotal}
          </p>
          <p className="text-accent-400 text-sm font-body">
            <span className="font-semibold">Executed:</span> {data.executedTotal}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div 
      data-testid="visualization-panel" 
      className="glass rounded-2xl p-6 shadow-2xl border border-slate-700/50 h-[500px] flex flex-col"
    >
      <h2 className="text-2xl font-display font-bold text-slate-100 mb-4 flex items-center gap-2">
        <span className="text-success">📊</span>
        Real-time Visualization
      </h2>
      
      <div data-testid="visualization-chart" className="flex-1 min-h-0">
        {cumulativeData.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500 text-sm font-body italic">
              Chart will appear when you start typing...
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cumulativeData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis 
                dataKey="time" 
                stroke="#94a3b8"
                label={{ value: 'Time (ms)', position: 'insideBottom', offset: -5, fill: '#94a3b8' }}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <YAxis 
                stroke="#94a3b8"
                label={{ value: 'Event Count', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }}
                iconType="line"
              />
              <Line 
                type="monotone" 
                dataKey="rawTotal" 
                stroke="#0ba5e9" 
                strokeWidth={2}
                name="Raw Input Events"
                dot={{ fill: '#0ba5e9', r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="executedTotal" 
                stroke="#f97316" 
                strokeWidth={2}
                name="Executed Function Calls"
                dot={{ fill: '#f97316', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}

export default VisualizationPanel