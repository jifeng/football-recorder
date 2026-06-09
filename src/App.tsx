import { useState } from 'react'
import { useMatchState } from './hooks/useMatchState'
import { useMatchTimer } from './hooks/useMatchTimer'
import { useCamera } from './hooks/useCamera'
import { useCanvasCompositor } from './hooks/useCanvasCompositor'
import { useMediaRecorder } from './hooks/useMediaRecorder'
import { formatTime } from './utils/formatTime'
import { CameraPreview } from './components/CameraPreview'
import { TeamNameEditor } from './components/TeamNameEditor'
import { ScoreControls } from './components/ScoreControls'
import { RecordButton } from './components/RecordButton'
import { EventLog } from './components/EventLog'

export default function App() {
  const { state, setHomeTeam, setAwayTeam, setHomeColor, setAwayColor, addGoal, removeGoal, setHalf } = useMatchState()
  const { elapsedMs, timerState, start, pause, resume } = useMatchTimer()
  const { videoRef, streamRef, isActive, error, startCamera } = useCamera()
  const { isRecording, hasRecovery, startRecording, stopRecording, recoverRecording, discardRecovery } = useMediaRecorder()
  const [showLog, setShowLog] = useState(false)

  const timeStr = formatTime(elapsedMs)

  const { canvasRef } = useCanvasCompositor({
    videoRef,
    matchState: state,
    timeStr,
    isActive,
  })

  const handleStartRecording = () => {
    startRecording(canvasRef, streamRef.current)
  }

  return (
    <div className="h-full flex flex-col bg-slate-950">
      {/* Top: Scoreboard */}
      <div className="flex items-center justify-between px-2 py-1 bg-slate-900/90 backdrop-blur border-b border-white/10">
        <TeamNameEditor name={state.homeTeam} color={state.homeColor} onChange={setHomeTeam} onColorChange={setHomeColor} />
        <div className="flex flex-col items-center leading-none">
          <span className="text-xl font-bold text-green-400">{state.homeScore} - {state.awayScore}</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <button
              className={`text-[9px] px-1 rounded ${state.half === 'first' ? 'text-green-400' : 'text-slate-500'}`}
              onClick={() => setHalf('first')}
            >上</button>
            <button
              className="text-[10px] font-mono text-amber-400"
              onClick={timerState === 'stopped' ? start : timerState === 'running' ? pause : resume}
            >{timeStr}</button>
            <button
              className={`text-[9px] px-1 rounded ${state.half === 'second' ? 'text-green-400' : 'text-slate-500'}`}
              onClick={() => setHalf('second')}
            >下</button>
          </div>
        </div>
        <TeamNameEditor name={state.awayTeam} color={state.awayColor} onChange={setAwayTeam} onColorChange={setAwayColor} />
      </div>

      {/* Middle: Camera Preview */}
      <CameraPreview
        videoRef={videoRef}
        canvasRef={canvasRef}
        isActive={isActive}
        error={error}
        onStart={startCamera}
      />

      {/* Bottom: Controls - single row, same height as top */}
      <div className="bg-slate-900/90 backdrop-blur border-t border-white/10 px-2 py-1 flex items-center justify-between">
        <ScoreControls
          score={state.homeScore}
          onAdd={() => addGoal('home', elapsedMs)}
          onRemove={() => removeGoal('home')}
        />
        <RecordButton
          isRecording={isRecording}
          disabled={!isActive}
          onStart={handleStartRecording}
          onStop={stopRecording}
        />
        <ScoreControls
          score={state.awayScore}
          onAdd={() => addGoal('away', elapsedMs)}
          onRemove={() => removeGoal('away')}
        />
      </div>

      {/* Recovery prompt */}
      {hasRecovery && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-slate-800 rounded-xl p-4 shadow-2xl border border-white/10 w-[280px]">
          <p className="text-white text-sm text-center mb-3">检测到上次未保存的录像，是否恢复？</p>
          <div className="flex gap-2">
            <button
              className="flex-1 py-2 rounded-lg bg-green-500 text-white text-sm font-medium active:bg-green-600"
              onClick={recoverRecording}
            >恢复保存</button>
            <button
              className="flex-1 py-2 rounded-lg bg-slate-600 text-white text-sm font-medium active:bg-slate-700"
              onClick={discardRecovery}
            >丢弃</button>
          </div>
        </div>
      )}

      {/* Event Log Drawer */}
      <EventLog
        events={state.events}
        homeTeam={state.homeTeam}
        awayTeam={state.awayTeam}
        isOpen={showLog}
        onClose={() => setShowLog(false)}
      />
    </div>
  )
}
