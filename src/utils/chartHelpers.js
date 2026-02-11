/**
 * Returns chart data in the format expected by the verification system
 */
export const getChartDataStructure = (rawEvents, executedEvents) => {
  return {
    rawEvents: rawEvents.map(event => ({
      time: event.time,
      value: event.value
    })),
    executedEvents: executedEvents.map(event => ({
      time: event.time,
      value: event.value
    }))
  }
}