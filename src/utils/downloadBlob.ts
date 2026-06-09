export async function downloadBlob(blob: Blob, filename: string) {
  // Try navigator.share() first (mobile: allows saving to camera roll)
  if (navigator.share && navigator.canShare) {
    const file = new File([blob], filename, { type: blob.type })
    if (navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: '足球比赛录像',
        })
        return
      } catch (e) {
        // User cancelled or share failed, fall through to download
        if ((e as Error).name === 'AbortError') return
      }
    }
  }

  // Fallback: standard download
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
