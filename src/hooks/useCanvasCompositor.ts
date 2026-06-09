import { useCallback, useEffect, useRef } from 'react'
import type { MatchState } from '../types/match'
import { drawScoreboard } from '../utils/drawScoreboard'

interface CompositorOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>
  matchState: MatchState
  timeStr: string
  isActive: boolean
}

export function useCanvasCompositor({ videoRef, matchState, timeStr, isActive }: CompositorOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const matchStateRef = useRef(matchState)
  const timeStrRef = useRef(timeStr)

  // Keep refs in sync to avoid stale closures in rAF loop
  matchStateRef.current = matchState
  timeStrRef.current = timeStr

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(draw)
      return
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Match canvas size to video
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
    }

    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Draw scoreboard overlay
    drawScoreboard(ctx, matchStateRef.current, timeStrRef.current, canvas.width)

    rafRef.current = requestAnimationFrame(draw)
  }, [videoRef])

  useEffect(() => {
    if (isActive) {
      rafRef.current = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(rafRef.current)
    }
    return () => cancelAnimationFrame(rafRef.current)
  }, [isActive, draw])

  return { canvasRef }
}
