import type { GoalEvent } from '../types/match'

interface Props {
  events: GoalEvent[]
  homeTeam: string
  awayTeam: string
  isOpen: boolean
  onClose: () => void
}

export function EventLog({ events, homeTeam, awayTeam, isOpen, onClose }: Props) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="w-full max-h-[60vh] bg-slate-900 rounded-t-2xl p-4 overflow-y-auto border-t border-white/10"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-white font-medium">进球记录</h3>
          <button className="text-slate-400 text-sm" onClick={onClose}>关闭</button>
        </div>
        {events.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-4">暂无进球</p>
        ) : (
          <div className="space-y-2">
            {events.map(event => (
              <div
                key={event.id}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5"
              >
                <span className="text-amber-400 font-mono text-sm">{event.time}</span>
                <span className="text-green-400">⚽</span>
                <span className="text-white text-sm">
                  {event.team === 'home' ? homeTeam : awayTeam}
                </span>
                <span className="text-slate-500 text-xs ml-auto">
                  {event.half === 'first' ? '上半场' : '下半场'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
