interface Props {
  score: number
  onAdd: () => void
  onRemove: () => void
}

export function ScoreControls({ score, onAdd, onRemove }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 text-lg font-bold active:bg-red-500/40 transition-colors flex items-center justify-center"
        onClick={onRemove}
      >
        -
      </button>
      <span className="text-xl font-bold text-white w-5 text-center">{score}</span>
      <button
        className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 text-lg font-bold active:bg-green-500/40 transition-colors flex items-center justify-center"
        onClick={onAdd}
      >
        +
      </button>
    </div>
  )
}
