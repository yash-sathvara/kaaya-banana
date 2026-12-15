import { useEffect, useState } from 'react'
import bananaChipImg from '../assets/images/banana-chips.png'
import kunjuMascotImg from '../assets/images/kunju-mascot-wbg.png'

interface PageLoaderProps {
  progress: number
  isReady: boolean
}

const FLOATING_CHIPS = [
  { className: 'left-[7%] top-[24%] h-20 w-20 -rotate-12 opacity-90 sm:h-28 sm:w-28' },
  { className: 'left-[13%] top-[56%] h-14 w-14 rotate-45 opacity-55 blur-[1.5px] sm:h-20 sm:w-20' },
  { className: 'right-[15%] top-[10%] h-14 w-14 rotate-12 opacity-55 blur-[1.5px] sm:h-20 sm:w-20' },
  { className: 'right-[8%] top-[40%] h-20 w-20 rotate-12 opacity-90 sm:h-28 sm:w-28' },
]

export function PageLoader({ progress, isReady }: PageLoaderProps) {
  const [shouldRender, setShouldRender] = useState(true)

  useEffect(() => {
    if (!isReady) return
    const timer = window.setTimeout(() => {
      setShouldRender(false)
    }, 550)
    return () => window.clearTimeout(timer)
  }, [isReady])

  if (!shouldRender) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FCF8EB] px-6 text-[#1B331F] transition-opacity duration-500 ${
        isReady ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Kaaya Banana Chips"
    >
      {/* Floating Banana Chips (depth-of-field slices on left & right) */}
      {FLOATING_CHIPS.map((chip, index) => (
        <img
          key={index}
          src={bananaChipImg}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute select-none object-contain drop-shadow-[0_10px_14px_rgba(42,31,24,0.16)] ${chip.className}`}
        />
      ))}

      {/* Center Mascot, Brand & Progress */}
      <div className="relative flex flex-col items-center text-center">
        {/* Soft Warm Yellow Circular Glow Behind Kunju */}
        <div className="relative flex items-center justify-center">
          <div
            className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#F3B51A]/20 blur-sm sm:h-52 sm:w-52"
            aria-hidden="true"
          />
          <img
            src={kunjuMascotImg}
            alt="Kunju mascot"
            className="relative h-44 w-auto object-contain drop-shadow-[0_14px_18px_rgba(27,51,31,0.16)] sm:h-52"
          />
        </div>

        {/* Brand Wordmark */}
        <h1 className="mt-2 font-serif text-5xl font-bold tracking-tight text-[#1B331F] sm:text-6xl">
          Kaaya
        </h1>

        {/* Subtitle with side divider lines */}
        <div className="mt-2.5 flex items-center gap-3">
          <span className="h-px w-6 bg-[#1B331F]/35 sm:w-8" aria-hidden="true" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B331F]/70 sm:text-xs">
            Preparing Kerala&apos;s golden crunch
          </p>
          <span className="h-px w-6 bg-[#1B331F]/35 sm:w-8" aria-hidden="true" />
        </div>

        {/* Rounded Progress Bar & Percentage */}
        <div className="mt-6 w-64 sm:w-80">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1B331F]/12">
            <div
              className="h-full rounded-full bg-[#F3B51A] transition-all duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <p className="mt-2.5 text-sm font-semibold tabular-nums tracking-wider text-[#1B331F]/80">
            {progress}%
          </p>
        </div>
      </div>
    </div>
  )
}
