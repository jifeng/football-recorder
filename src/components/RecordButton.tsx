interface Props {
  isRecording: boolean
  disabled: boolean
  onStart: () => void
  onStop: () => void
}

export function RecordButton({ isRecording, disabled, onStart, onStop }: Props) {
  return (
    <button
      className={`w-12 h-12 rounded-full border-3 flex items-center justify-center transition-all active:scale-95 ${
        isRecording
          ? 'border-red-500 bg-red-500/20'
          : disabled
            ? 'border-slate-600 bg-slate-800 opacity-50'
            : 'border-white/50 bg-white/10'
      }`}
      onClick={isRecording ? onStop : onStart}
      disabled={disabled && !isRecording}
    >
      {isRecording ? (
        <div className="w-4 h-4 rounded-sm bg-red-500 animate-pulse" />
      ) : (
        <div className="w-7 h-7 rounded-full bg-red-500" />
      )}
    </button>
  )
}
