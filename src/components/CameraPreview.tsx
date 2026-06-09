interface Props {
  videoRef: React.RefObject<HTMLVideoElement | null>
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  isActive: boolean
  error: string | null
  onStart: () => void
}

export function CameraPreview({ videoRef, canvasRef, isActive, error, onStart }: Props) {
  return (
    <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
      {/* Hidden video element for camera feed */}
      <video
        ref={videoRef}
        className="hidden"
        playsInline
        muted
      />

      {/* Visible canvas with composited output */}
      {isActive ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center gap-4">
          {error ? (
            <p className="text-red-400 text-sm px-4 text-center">{error}</p>
          ) : null}
          <button
            className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium text-lg active:bg-green-600 transition-colors"
            onClick={onStart}
          >
            启动摄像头
          </button>
          <p className="text-slate-500 text-xs">需要摄像头和麦克风权限</p>
        </div>
      )}
    </div>
  )
}
