import { useCallback, useEffect, useRef, useState } from 'react'
import { downloadBlob } from '../utils/downloadBlob'
import { saveChunk, clearChunks, getRecoveryChunks, hasRecoveryData } from '../utils/recordingStorage'

function getSupportedMimeType(): string {
  const types = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4;codecs=h264,aac',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ]
  return types.find(t => MediaRecorder.isTypeSupported(t)) || ''
}

export function useMediaRecorder() {
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const mimeTypeRef = useRef('')
  const [isRecording, setIsRecording] = useState(false)
  const [hasRecovery, setHasRecovery] = useState(false)

  // Check for recovery data on mount
  useEffect(() => {
    hasRecoveryData().then(setHasRecovery)
  }, [])

  const startRecording = useCallback((
    canvasRef: React.RefObject<HTMLCanvasElement | null>,
    audioStream: MediaStream | null,
  ) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const mimeType = getSupportedMimeType()
    if (!mimeType) {
      alert('您的浏览器不支持视频录制')
      return
    }
    mimeTypeRef.current = mimeType

    const canvasStream = canvas.captureStream(30)

    if (audioStream) {
      const audioTracks = audioStream.getAudioTracks()
      audioTracks.forEach(track => canvasStream.addTrack(track))
    }

    const recorder = new MediaRecorder(canvasStream, { mimeType })
    chunksRef.current = []

    // Clear any previous recovery data
    clearChunks()
    setHasRecovery(false)

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data)
        // Persist every chunk to IndexedDB for crash recovery
        saveChunk(e.data)
      }
    }

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType })
      const ext = mimeType.includes('mp4') ? 'mp4' : 'webm'
      const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '')
      downloadBlob(blob, `football_${timestamp}.${ext}`)
      chunksRef.current = []
      clearChunks()
      setHasRecovery(false)
    }

    recorder.start(1000)
    recorderRef.current = recorder
    setIsRecording(true)
  }, [])

  const stopRecording = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop()
      recorderRef.current = null
      setIsRecording(false)
    }
  }, [])

  // Recover video from IndexedDB after crash
  const recoverRecording = useCallback(async () => {
    const chunks = await getRecoveryChunks()
    if (chunks.length === 0) return

    const mimeType = getSupportedMimeType() || 'video/mp4'
    const blob = new Blob(chunks, { type: mimeType })
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm'
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '')
    await downloadBlob(blob, `football_recovered_${timestamp}.${ext}`)
    await clearChunks()
    setHasRecovery(false)
  }, [])

  const discardRecovery = useCallback(async () => {
    await clearChunks()
    setHasRecovery(false)
  }, [])

  return { isRecording, hasRecovery, startRecording, stopRecording, recoverRecording, discardRecovery }
}
