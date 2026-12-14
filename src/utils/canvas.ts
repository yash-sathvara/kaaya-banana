/**
 * Draws an image onto a canvas using HiDPI scaling and object-cover aspect fitting.
 */
export function drawCoverFrame(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  horizontalBias = 0.5,
) {
  if (!img.complete || img.naturalWidth === 0) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const rect = canvas.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const targetWidth = Math.round(rect.width * dpr)
  const targetHeight = Math.round(rect.height * dpr)

  if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
    canvas.width = targetWidth
    canvas.height = targetHeight
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, rect.width, rect.height)

  const scale = Math.max(
    rect.width / img.naturalWidth,
    rect.height / img.naturalHeight,
  )
  const drawWidth = img.naturalWidth * scale
  const drawHeight = img.naturalHeight * scale

  const offsetX = (rect.width - drawWidth) * horizontalBias
  const offsetY = (rect.height - drawHeight) * 0.5

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
}
