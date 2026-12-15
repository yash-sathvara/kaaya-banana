import { useEffect, useState } from 'react'

interface PageLoaderProps {
  progress: number
  isReady: boolean
}

function BananaIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-24 w-24 animate-bounce drop-shadow-[0_12px_18px_rgba(27,51,31,0.16)]"
      fill="none"
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M62 12c2 5 2 9 0 14"
        stroke="#4A3525"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Green Nendran Banana Body */}
      <path
        d="M62 24c16 8 26 28 24 50-2 18-12 31-26 35-10 3-20-3-24-13 8-8 14-21 15-36 1-14-3-26-10-33 6-4 14-5 21-3Z"
        fill="#72A441"
        stroke="#1B331F"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Highlight Ridge */}
      <path
        d="M66 32c10 10 14 26 12 43-1 11-6 21-13 27"
        stroke="#A4CC66"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Cute Tip */}
      <circle cx="48" cy="99" r="3.5" fill="#4A3525" />
    </svg>
  )
}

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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF5E4] px-6 text-[#1B331F] transition-opacity duration-500 ${
        isReady ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Kaaya Banana Chips"
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#F3B51A]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center">
        <BananaIllustration />

        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#1B331F] sm:text-5xl">
          Kaaya
        </h1>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#1B331F]/65">
          Preparing Kerala&apos;s golden crunch
        </p>

        {/* Progress Bar */}
        <div className="mt-7 w-56 sm:w-64">
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#1B331F]/12">
            <div
              className="h-full rounded-full bg-[#F3B51A] transition-all duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs font-semibold tabular-nums tracking-widest text-[#1B331F]/70">
            {progress}%
          </p>
        </div>
      </div>
    </div>
  )
}
