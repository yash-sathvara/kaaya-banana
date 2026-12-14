import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Play } from 'lucide-react'
import packetYellow from '../assets/images/packet-yellow.png'

gsap.registerPlugin(ScrollTrigger)

const frameModules = import.meta.glob('../assets/frames/section-1/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const FRAME_URLS = Object.keys(frameModules)
  .sort()
  .map((key) => frameModules[key])

function drawCoverFrame(canvas: HTMLCanvasElement, img: HTMLImageElement) {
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

  // Keep Kunju (on the right side of the frame) well-framed on narrow screens
  const horizontalBias = rect.width < 768 ? 0.68 : 0.5
  const offsetX = (rect.width - drawWidth) * horizontalBias
  const offsetY = (rect.height - drawHeight) * 0.5

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
}

export function HeroCanvasSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const packetRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    const canvasEl = canvasRef.current
    if (!sectionEl || !canvasEl || FRAME_URLS.length === 0) return

    const images: HTMLImageElement[] = new Array(FRAME_URLS.length)
    const state = { frame: 0 }
    let lastDrawnFrame = -1

    const renderFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(FRAME_URLS.length - 1, index))
      const img = images[clamped]
      if (!img || !img.complete || img.naturalWidth === 0) return
      drawCoverFrame(canvasEl, img)
      lastDrawnFrame = clamped
    }

    FRAME_URLS.forEach((url, idx) => {
      const img = new Image()
      img.src = url
      img.onload = () => {
        if (idx === 0 && lastDrawnFrame === -1) {
          renderFrame(0)
        } else if (Math.round(state.frame) === idx) {
          renderFrame(idx)
        }
      }
      images[idx] = img
    })

    const handleResize = () => {
      const current = lastDrawnFrame >= 0 ? lastDrawnFrame : Math.round(state.frame)
      renderFrame(current)
      ScrollTrigger.refresh()
    }

    window.addEventListener('resize', handleResize)

    const ctx = gsap.context(() => {
      gsap.set(scrimRef.current, { opacity: 0 })
      gsap.set(copyRef.current, { opacity: 0, y: 28 })
      gsap.set(packetRef.current, { opacity: 0, y: 24, scale: 0.9 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
        },
      })

      // 0% -> 68%: Scrub video frames as Kunju walks in and grabs the rope
      tl.to(
        state,
        {
          frame: FRAME_URLS.length - 1,
          ease: 'none',
          duration: 0.68,
          onUpdate: () => {
            const target = Math.round(state.frame)
            if (target !== lastDrawnFrame) {
              renderFrame(target)
            }
          },
        },
        0,
      )

      // Fade out scroll hint quickly
      tl.to(
        scrollHintRef.current,
        {
          opacity: 0,
          y: 12,
          duration: 0.12,
          ease: 'power1.out',
        },
        0,
      )

      // 52% -> 80%: Reveal scrim, hero copy, and center packet as rope is pulled
      tl.to(
        scrimRef.current,
        {
          opacity: 1,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.5,
      )

      tl.to(
        copyRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
        },
        0.54,
      )

      tl.to(
        packetRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.24,
          ease: 'back.out(1.2)',
        },
        0.56,
      )
    }, sectionRef)

    return () => {
      window.removeEventListener('resize', handleResize)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[300vh] w-full bg-[#1B331F]"
      aria-label="Kaaya Banana Chips Hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Scrubbed Video Frame Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        {/* Readability Gradient Scrim (fades in with overlay text) */}
        <div
          ref={scrimRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#122415]/85 via-[#122415]/45 to-transparent"
          aria-hidden="true"
        />

        {/* React Overlay UI (Left Copy + Center Packet, leaving Right open for Kunju) */}
        <div className="relative z-10 mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Hero Copy */}
          <div ref={copyRef} className="max-w-lg lg:col-span-5">
            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#FAF5E4] sm:text-5xl lg:text-6xl">
              Kerala&apos;s golden{' '}
              <span className="text-[#F3B51A]">crunch.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF5E4]/85 sm:text-base">
              Real Nendran bananas, fried in pure coconut oil. Just the way
              it&apos;s made at home.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#shop"
                className="inline-flex items-center justify-center rounded-full bg-[#F3B51A] px-6 py-3 text-sm font-semibold text-[#1B331F] shadow-md transition-transform duration-200 hover:scale-[1.03] hover:bg-[#f7c137] active:scale-[0.98]"
              >
                Shop flavours
              </a>

              <a
                href="#meet-kunju"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF5E4]/35 bg-[#1B331F]/45 px-5 py-3 text-sm font-semibold text-[#FAF5E4] backdrop-blur-xs transition-colors duration-200 hover:border-[#FAF5E4]/70 hover:bg-[#1B331F]/75"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>How it&apos;s made</span>
              </a>
            </div>
          </div>

          {/* Center Packet Reveal */}
          <div
            ref={packetRef}
            className="flex items-center justify-center lg:col-span-3"
          >
            <img
              src={packetYellow}
              alt="Kaaya Classic Salted Kerala Banana Chips"
              className="max-h-[200px] w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)] sm:max-h-[260px] lg:max-h-[380px]"
            />
          </div>

          {/* Right Spacer for Kunju + Rope on Canvas */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
        </div>

        {/* Initial Scroll Prompt */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#FAF5E4]/80"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
            Scroll to pull the rope
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
