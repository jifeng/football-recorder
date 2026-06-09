import type { TimerState } from '../types/match'
import { formatTime } from '../utils/formatTime'

interface Props {
  elapsedMs: number
  timerState: TimerState
  onStart: () => void
  onPause: () => void
  onResume: () => void
}

export function TimerDisplay({ elapsedMs, timerState, onStart, onPause, onResume }: Props) {
  const handleClick = () => {
    if (timerState === 'stopped') onStart()
    else if (timerState === 'running') onPause()
    else onResume()
  }

  const stateLabel = timerState === 'running' ? '暂停' : timerState === 'paused' ? '继续' : '开始'

  return (
    <button
      className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg bg-white/5 active:bg-white/10 transition-colors"
      onClick={handleClick}
    >
      <span className="text-2xl font-mono font-bold text-amber-400">
        {formatTime(elapsedMs)}
      </span>
      <span className="text-[10px] text-slate-400">{stateLabel}</span>
    </button>
  )
}
