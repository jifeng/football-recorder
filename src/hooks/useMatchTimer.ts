import { useCallback, useEffect, useRef, useState } from 'react'
import type { TimerState } from '../types/match'

export function useMatchTimer() {
  const [elapsedMs, setElapsedMs] = useState(0)
  const [timerState, setTimerState] = useState<TimerState>('stopped')
  const startTimeRef = useRef(0)
  const accumulatedRef = useRef(0)
  const rafRef = useRef<number>(0)

  const tick = useCallback(() => {
    const now = performance.now()
    setElapsedMs(accumulatedRef.current + (now - startTimeRef.current))
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const start = useCallback(() => {
    startTimeRef.current = performance.now()
    setTimerState('running')
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    accumulatedRef.current += performance.now() - startTimeRef.current
    setTimerState('paused')
  }, [])

  const resume = useCallback(() => {
    startTimeRef.current = performance.now()
    setTimerState('running')
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    accumulatedRef.current = 0
    setElapsedMs(0)
    setTimerState('stopped')
  }, [])

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return { elapsedMs, timerState, start, pause, resume, reset }
}
