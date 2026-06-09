interface Props {
  half: 'first' | 'second'
  onChange: (half: 'first' | 'second') => void
}

export function HalfSelector({ half, onChange }: Props) {
  return (
    <div className="flex rounded-lg overflow-hidden border border-white/20">
      <button
        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
          half === 'first' ? 'bg-green-500 text-white' : 'bg-white/5 text-slate-400'
        }`}
        onClick={() => onChange('first')}
      >
        上半场
      </button>
      <button
        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
          half === 'second' ? 'bg-green-500 text-white' : 'bg-white/5 text-slate-400'
        }`}
        onClick={() => onChange('second')}
      >
        下半场
      </button>
    </div>
  )
}
