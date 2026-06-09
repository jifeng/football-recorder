import type { MatchState } from '../types/match'

export function drawScoreboard(
  ctx: CanvasRenderingContext2D,
  matchState: MatchState,
  timeStr: string,
  canvasWidth: number,
) {
  const scale = canvasWidth / 720
  const barY = 16 * scale
  const barHeight = 28 * scale
  const fontSize = 11 * scale
  const scoreFontSize = 15 * scale
  const centerX = canvasWidth / 2

  // --- World Cup style scoreboard ---
  // Total width of the scoreboard bar
  const totalWidth = 320 * scale
  const startX = centerX - totalWidth / 2

  // Timer box (center bottom, below the teams)
  const timerW = 52 * scale
  const timerH = 16 * scale
  const timerY = barY + barHeight - 2 * scale
  const timerX = centerX - timerW / 2

  // Timer pill
  ctx.beginPath()
  ctx.roundRect(timerX, timerY, timerW, timerH, [0, 0, 4 * scale, 4 * scale])
  ctx.fillStyle = '#1a1a2e'
  ctx.fill()

  ctx.font = `600 ${fontSize * 0.8}px "SF Mono", ui-monospace, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(timeStr, centerX, timerY + timerH / 2)

  // Half indicator dot
  const dotR = 2.5 * scale
  ctx.beginPath()
  ctx.arc(centerX + timerW / 2 - 8 * scale, timerY + timerH / 2, dotR, 0, Math.PI * 2)
  ctx.fillStyle = matchState.half === 'first' ? '#22c55e' : '#f59e0b'
  ctx.fill()

  // --- Main scoreboard bar ---
  const scoreBoxW = 36 * scale
  const teamBoxW = (totalWidth - scoreBoxW) / 2

  // Home team background (left)
  ctx.beginPath()
  ctx.roundRect(startX, barY, teamBoxW, barHeight, [6 * scale, 0, 0, 6 * scale])
  ctx.fillStyle = matchState.homeColor
  ctx.fill()

  // Away team background (right)
  ctx.beginPath()
  ctx.roundRect(startX + teamBoxW + scoreBoxW, barY, teamBoxW, barHeight, [0, 6 * scale, 6 * scale, 0])
  ctx.fillStyle = matchState.awayColor
  ctx.fill()

  // Score center box (dark)
  ctx.beginPath()
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(startX + teamBoxW, barY, scoreBoxW, barHeight)

  // Team names - white text with subtle shadow for readability
  ctx.textBaseline = 'middle'
  const teamCenterY = barY + barHeight / 2

  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = 2 * scale
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 1 * scale

  // Home team name
  ctx.font = `700 ${fontSize}px "SF Pro Display", -apple-system, sans-serif`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(matchState.homeTeam, startX + teamBoxW / 2, teamCenterY)

  // Away team name
  ctx.fillText(matchState.awayTeam, startX + teamBoxW + scoreBoxW + teamBoxW / 2, teamCenterY)

  // Reset shadow
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 0

  // Score text
  ctx.font = `bold ${scoreFontSize}px "SF Pro Display", -apple-system, sans-serif`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(`${matchState.homeScore} - ${matchState.awayScore}`, startX + teamBoxW + scoreBoxW / 2, teamCenterY)

  // Subtle bottom highlight on the whole bar
  ctx.beginPath()
  ctx.roundRect(startX, barY + barHeight - 2 * scale, totalWidth, 2 * scale, 1 * scale)
  ctx.fillStyle = 'rgba(255,255,255,0.1)'
  ctx.fill()
}
