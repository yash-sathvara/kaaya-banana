import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { drawCoverFrame } from '../utils/canvas'

gsap.registerPlugin(ScrollTrigger)

const frameModules = import.meta.glob('../assets/frames/section-2/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const FRAME_URLS = Object.keys(frameModules)
  .sort()
  .map((key) => frameModules[key])

interface ProcessStep {
  title: string
  description: string
  threshold: number
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Slice',
    description:
      'Raw green Nendran bananas, peeled by hand and sliced thin into the waiting oil.',
    threshold: 0,
  },
  {
    title: 'Fry',
    description:
      'Slow-fried in pure coconut oil until bubbling, crisp, and golden brown.',
    threshold: 0.18,
  },
  {
    title: 'Lift',
    description:
      'Scooped out at the exact crunch point and drained into a warm serving bowl.',
    threshold: 0.33,
  },
  {
    title: 'Pack',
    description:
      'Sealed fresh in small batches, ready to crunch straight from the bag.',
    threshold: 0.45,
  },
]

function getStepIndex(progress: number): number {
  for (let i = PROCESS_STEPS.length - 1; i >= 0; i--) {
    if (progress >= PROCESS_STEPS[i].threshold) {
      return i
    }
  }
  return 0
}

export function HowItsMadeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)
  const progressDotRef = useRef<HTMLDivElement>(null)
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  useEffect(() => {
    const sectionEl = sectionRef.current
    const canvasEl = canvasRef.current
    if (!sectionEl || !canvasEl || FRAME_URLS.length === 0) return

    const images: HTMLImageElement[] = new Array(FRAME_URLS.length)
    const state = { frame: 0 }
    let lastDrawnFrame = -1
    let lastStep = 0

    const renderFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(FRAME_URLS.length - 1, index))
      const img = images[clamped]
      if (!img || !img.complete || img.naturalWidth === 0) return
      drawCoverFrame(canvasEl, img, 0.5)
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
      gsap.set(progressFillRef.current, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(progressDotRef.current, { left: '0%' })

      let isPlaying = false

      const lockScroll = () => {
        window.dispatchEvent(
          new CustomEvent('kaaya:scroll-lock', {
            detail: { locked: true, snapTarget: sectionEl },
          }),
        )
      }

      const unlockScroll = () => {
        isPlaying = false
        window.dispatchEvent(
          new CustomEvent('kaaya:scroll-lock', { detail: { locked: false } }),
        )
      }

      const tl = gsap.timeline({
        paused: true,
        onComplete: unlockScroll,
        onReverseComplete: unlockScroll,
      })

      tl.to(state, {
        frame: FRAME_URLS.length - 1,
        duration: 6.5,
        ease: 'none',
        onUpdate: () => {
          const target = Math.round(state.frame)
          if (target !== lastDrawnFrame) {
            renderFrame(target)
          }

          const progress = tl.progress()
          if (progressFillRef.current) {
            gsap.set(progressFillRef.current, { scaleX: progress })
          }
          if (progressDotRef.current) {
            gsap.set(progressDotRef.current, { left: `${progress * 100}%` })
          }

          const nextStep = getStepIndex(progress)
          if (nextStep !== lastStep) {
            lastStep = nextStep
            setActiveStepIndex(nextStep)
          }
        },
      })

      let playTimeout: number | undefined

      const playForward = () => {
        if (isPlaying) return
        isPlaying = true
        lockScroll()
        state.frame = 0
        lastDrawnFrame = -1
        lastStep = 0
        setActiveStepIndex(0)
        renderFrame(0)
        window.clearTimeout(playTimeout)
        playTimeout = window.setTimeout(() => {
          tl.play(0)
        }, 650)
      }

      const playReverse = () => {
        if (isPlaying) return
        isPlaying = true
        lockScroll()
        const lastIndex = FRAME_URLS.length - 1
        state.frame = lastIndex
        lastDrawnFrame = -1
        lastStep = PROCESS_STEPS.length - 1
        setActiveStepIndex(PROCESS_STEPS.length - 1)
        renderFrame(lastIndex)
        window.clearTimeout(playTimeout)
        playTimeout = window.setTimeout(() => {
          tl.reverse(tl.duration())
        }, 650)
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 25%',
        end: 'bottom 85%',
        onEnter: playForward,
        onEnterBack: playReverse,
      })

      return () => {
        window.clearTimeout(playTimeout)
      }
    }, sectionRef)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.dispatchEvent(
        new CustomEvent('kaaya:scroll-lock', { detail: { locked: false } }),
      )
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="how-its-made"
      className="relative h-screen w-full overflow-hidden bg-[#1B331F]"
      aria-label="How Kaaya Banana Chips are made"
    >
      <div className="relative h-full w-full overflow-hidden">
        {/* Auto-played Video Frame Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        {/* Top Readability Gradient Scrim */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#132415]/80 via-[#132415]/30 to-transparent"
          aria-hidden="true"
        />

        {/* Top Overlay: Step Progress (Left) & Title (Right) */}
        <div className="relative z-10 mx-auto w-full flex flex-col gap-6 px-4 pt-20 sm:px-6 sm:pt-24 md:flex-row md:items-start md:justify-between lg:px-20">
          {/* Left: Progress Bar with Circle Indicator & Active Step */}
          <div className="max-w-sm">
            <div className="relative h-1 w-44 rounded-full bg-[#FAF5E4]/25 sm:w-52">
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div
                  ref={progressFillRef}
                  className="h-full w-full bg-[#F3B51A]"
                />
              </div>
              <div
                ref={progressDotRef}
                className="absolute top-1/2 left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3B51A] ring-4 ring-[#F3B51A]/25 shadow-sm"
                aria-hidden="true"
              />
            </div>

            <div className="mt-4 grid">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeStepIndex
                const offsetClass = isActive
                  ? 'opacity-100 translate-y-0'
                  : index < activeStepIndex
                    ? 'pointer-events-none opacity-0 -translate-y-3'
                    : 'pointer-events-none opacity-0 translate-y-3'

                return (
                  <div
                    key={step.title}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 transition-all duration-500 ease-out ${offsetClass}`}
                  >
                    <h2 className="font-serif text-3xl font-bold tracking-tight text-[#FAF5E4] sm:text-4xl">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#FAF5E4]/85 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Section Headline */}
          <div className="md:text-right">
            <h2 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-[#FAF5E4] sm:text-4xl lg:text-5xl">
              From banana
              <br />
              <span className="text-[#F3B51A]">to bag</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
