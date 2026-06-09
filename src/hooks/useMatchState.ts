import { useCallback, useState } from 'react'
import type { GoalEvent, MatchState } from '../types/match'
import { formatTime } from '../utils/formatTime'

const initialState: MatchState = {
  homeTeam: '主队',
  awayTeam: '客队',
  homeColor: '#ef4444',
  awayColor: '#3b82f6',
  homeScore: 0,
  awayScore: 0,
  half: 'first',
  events: [],
}

export function useMatchState() {
  const [state, setState] = useState<MatchState>(initialState)

  const setHomeTeam = useCallback((name: string) => {
    setState(s => ({ ...s, homeTeam: name }))
  }, [])

  const setAwayTeam = useCallback((name: string) => {
    setState(s => ({ ...s, awayTeam: name }))
  }, [])

  const addGoal = useCallback((team: 'home' | 'away', elapsedMs: number) => {
    setState(s => {
      const event: GoalEvent = {
        id: crypto.randomUUID(),
        team,
        time: formatTime(elapsedMs),
        half: s.half,
        timestamp: Date.now(),
      }
      return {
        ...s,
        homeScore: team === 'home' ? s.homeScore + 1 : s.homeScore,
        awayScore: team === 'away' ? s.awayScore + 1 : s.awayScore,
        events: [...s.events, event],
      }
    })
    if (navigator.vibrate) navigator.vibrate(100)
  }, [])

  const removeGoal = useCallback((team: 'home' | 'away') => {
    setState(s => {
      const score = team === 'home' ? s.homeScore : s.awayScore
      if (score <= 0) return s
      // Remove the last goal event for this team
      const lastIdx = [...s.events].reverse().findIndex(e => e.team === team)
      const events = lastIdx >= 0
        ? s.events.filter((_, i) => i !== s.events.length - 1 - lastIdx)
        : s.events
      return {
        ...s,
        homeScore: team === 'home' ? s.homeScore - 1 : s.homeScore,
        awayScore: team === 'away' ? s.awayScore - 1 : s.awayScore,
        events,
      }
    })
  }, [])

  const setHalf = useCallback((half: 'first' | 'second') => {
    setState(s => ({ ...s, half }))
  }, [])

  const resetMatch = useCallback(() => {
    setState(initialState)
  }, [])

  const setHomeColor = useCallback((color: string) => {
    setState(s => ({ ...s, homeColor: color }))
  }, [])

  const setAwayColor = useCallback((color: string) => {
    setState(s => ({ ...s, awayColor: color }))
  }, [])

  return {
    state,
    setHomeTeam,
    setAwayTeam,
    setHomeColor,
    setAwayColor,
    addGoal,
    removeGoal,
    setHalf,
    resetMatch,
  }
}
