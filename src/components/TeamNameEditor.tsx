import { useState } from 'react'

const PRESET_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff']

interface Props {
  name: string
  color: string
  onChange: (name: string) => void
  onColorChange: (color: string) => void
}

export function TeamNameEditor({ name, color, onChange, onColorChange }: Props) {
  const [editing, setEditing] = useState(false)
  const [showColors, setShowColors] = useState(false)
  const [value, setValue] = useState(name)

  if (editing) {
    return (
      <input
        className="bg-white/10 text-white text-center text-sm rounded px-2 py-1 w-20 outline-none border border-white/30 focus:border-green-400"
        value={value}
        onChange={e => setValue(e.target.value)}
        onBlur={() => {
          setEditing(false)
          if (value.trim()) onChange(value.trim())
        }}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            setEditing(false)
            if (value.trim()) onChange(value.trim())
          }
        }}
        autoFocus
      />
    )
  }

  return (
    <div className="relative flex flex-col items-center gap-0.5">
      <button
        className="text-sm font-semibold px-2 py-0.5 rounded active:opacity-70 transition-opacity"
        style={{ color }}
        onClick={() => { setValue(name); setEditing(true) }}
        onContextMenu={e => { e.preventDefault(); setShowColors(!showColors) }}
      >
        {name}
      </button>
      <button
        className="w-4 h-4 rounded-full border-2 border-white/30 active:scale-110 transition-transform"
        style={{ backgroundColor: color }}
        onClick={() => setShowColors(!showColors)}
      />
      {showColors && (
        <div className="absolute top-full mt-1 z-50 flex gap-1 bg-slate-800 rounded-lg p-1.5 shadow-lg border border-white/10">
          {PRESET_COLORS.map(c => (
            <button
              key={c}
              className={`w-5 h-5 rounded-full border-2 transition-transform active:scale-110 ${c === color ? 'border-white scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
              onClick={() => { onColorChange(c); setShowColors(false) }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
