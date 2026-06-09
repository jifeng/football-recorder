export interface GoalEvent {
  id: string
  team: 'home' | 'away'
  time: string // formatted match time "23:45"
  half: 'first' | 'second'
  timestamp: number // Date.now()
}

export interface MatchState {
  homeTeam: string
  awayTeam: string
  homeColor: string
  awayColor: string
  homeScore: number
  awayScore: number
  half: 'first' | 'second'
  events: GoalEvent[]
}

export type TimerState = 'stopped' | 'running' | 'paused'
