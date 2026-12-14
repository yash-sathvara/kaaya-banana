import { useState, type ReactNode } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import kunjuMascot from '../assets/images/kunju-mascot.png'

interface MeetKunjuSectionProps {
  /** Pass a looping video URL later to replace the static mascot image */
  videoSrc?: string
}

interface TraitItem {
  label: string
  value: string
  icon: ReactNode
}

function VarietyIcon() {
  return (
    <svg viewBox="0 0 64 56" className="h-12 w-14" fill="none" aria-hidden="true">
      <path
        d="M24 10c2 12 9 25 22 31-8 4-19 1-26-7-6-7-7-17-2-24h6Z"
        fill="#5D8C34"
        stroke="#2A1F18"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M30 8c3 12 10 23 22 28-6 4-16 2-23-5-6-6-8-15-4-23h5Z"
        fill="#72A441"
        stroke="#2A1F18"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M36 9c4 10 10 19 20 22-4 4-13 3-19-3-6-5-8-13-5-19h4Z"
        fill="#84B84D"
        stroke="#2A1F18"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M22 10c4-4 11-5 16-2"
        stroke="#4A3525"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

function HometownIcon() {
  return (
    <svg viewBox="0 0 72 56" className="h-12 w-16" fill="none" aria-hidden="true">
      {/* Palm tree */}
      <path d="M51 46c1-11 2-20 4-28" stroke="#6B4423" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M55 18c-5-4-11-3-14 1M55 18c4-5 10-4 13 0M55 18c-6 0-11 4-11 8M55 18c5 1 9 5 9 9"
        stroke="#487A2A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Kerala house */}
      <path
        d="M12 29 29 17l17 12H12Z"
        fill="#B6492D"
        stroke="#2A1F18"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect
        x="16"
        y="29"
        width="26"
        height="17"
        rx="1"
        fill="#FAF5E4"
        stroke="#2A1F18"
        strokeWidth="1.6"
      />
      <rect x="25" y="35" width="7" height="11" fill="#5D3A22" />
      <rect x="19" y="34" width="4" height="4" fill="#8CC0D8" stroke="#2A1F18" strokeWidth="1" />
    </svg>
  )
}

function HeightIcon() {
  return (
    <svg viewBox="0 0 64 56" className="h-12 w-14" fill="none" aria-hidden="true">
      {/* Banana */}
      <path
        d="M18 11c5 0 9 11 9 22 0 7-3 14-8 14-4 0-7-7-7-15 0-11 2-21 6-21Z"
        fill="#72A441"
        stroke="#2A1F18"
        strokeWidth="1.6"
      />
      <path d="M18 7v4" stroke="#4A3525" strokeWidth="3" strokeLinecap="round" />
      {/* Ruler */}
      <rect
        x="34"
        y="8"
        width="10"
        height="40"
        rx="1.5"
        fill="#D9A05B"
        stroke="#2A1F18"
        strokeWidth="1.6"
      />
      <path
        d="M34 15h4M34 21h3M34 27h4M34 33h3M34 39h4"
        stroke="#2A1F18"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FlavourIcon() {
  return (
    <svg viewBox="0 0 72 56" className="h-12 w-16" fill="none" aria-hidden="true">
      {/* Leaf */}
      <path
        d="M15 39c0-10 8-17 18-17-1 10-8 17-18 17Z"
        fill="#6D9B3A"
        stroke="#2A1F18"
        strokeWidth="1.5"
      />
      {/* Banana chip slices */}
      <circle cx="34" cy="24" r="10" fill="#F6D55C" stroke="#2A1F18" strokeWidth="1.6" />
      <circle cx="34" cy="24" r="3" stroke="#C89B2B" strokeWidth="1.2" />
      <circle cx="49" cy="29" r="9.5" fill="#F8DC70" stroke="#2A1F18" strokeWidth="1.6" />
      <circle cx="49" cy="29" r="2.8" stroke="#C89B2B" strokeWidth="1.2" />
      {/* Peppercorns */}
      <circle cx="31" cy="40" r="2.4" fill="#2A1F18" />
      <circle cx="38" cy="43" r="2.2" fill="#3A281E" />
      <circle cx="44" cy="40" r="2.4" fill="#2A1F18" />
      <circle cx="51" cy="44" r="2" fill="#3A281E" />
    </svg>
  )
}

function ChipWatermark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none absolute select-none text-[#2A1F18]/10 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="2" />
      <circle cx="40" cy="40" r="26" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      <path
        d="M40 31v18M32 36l16 8M48 36l-16 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

const KUNJU_TRAITS: TraitItem[] = [
  {
    label: 'VARIETY',
    value: 'Nendran, raw and proud',
    icon: <VarietyIcon />,
  },
  {
    label: 'HOMETOWN',
    value: 'Thrissur, Kerala',
    icon: <HometownIcon />,
  },
  {
    label: 'HEIGHT',
    value: 'One very tall banana',
    icon: <HeightIcon />,
  },
  {
    label: 'FAVOURITE FLAVOUR',
    value: 'Malabar Pepper',
    icon: <FlavourIcon />,
  },
]

export function MeetKunjuSection({ videoSrc }: MeetKunjuSectionProps) {
  const [isMuted, setIsMuted] = useState(true)

  return (
    <section
      id="meet-kunju"
      className="relative w-full overflow-hidden bg-[#F3B51A] px-4 py-20 text-[#2A1F18] sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle background chip slice watermarks */}
      <ChipWatermark className="left-6 top-10 h-24 w-24 -rotate-12" />
      <ChipWatermark className="right-10 top-12 h-28 w-28 rotate-12" />
      <ChipWatermark className="bottom-10 left-1/3 h-20 w-20 rotate-6" />
      <ChipWatermark className="bottom-8 right-12 h-24 w-24 -rotate-6" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Mascot / Future Continuous Video */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-md items-center justify-center">
            {videoSrc ? (
              <>
                <video
                  src={videoSrc}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="max-h-[520px] w-full rounded-2xl object-contain"
                />
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="absolute bottom-3 left-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#2A1F18]/85 text-[#FAF5E4] shadow-md transition-transform hover:scale-105"
                  aria-label={isMuted ? 'Unmute Kunju video' : 'Mute Kunju video'}
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </>
            ) : (
              <img
                src={kunjuMascot}
                alt="Kunju, the Kaaya Kerala banana mascot holding a cup of banana chips"
                className="max-h-[520px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(42,31,24,0.22)]"
              />
            )}
          </div>
        </div>

        {/* Right Column: Story & 2x2 Trait Grid */}
        <div className="w-full max-w-xl lg:col-span-6 lg:col-start-7 lg:justify-self-end">
          <h2 className="font-serif text-4xl font-bold tracking-tight text-[#2A1F18] sm:text-5xl lg:text-6xl">
            This is Kunju.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#2A1F18]/85 sm:text-base">
            Kunju means &ldquo;little one&rdquo; in Malayalam, which is funny, because Kunju
            thinks he is the most important banana in Kerala. He slices, he fries, he packs,
            and he personally checks every batch for crunch.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {KUNJU_TRAITS.map((trait) => (
              <div key={trait.label} className="flex flex-col items-start">
                <div className="mb-2">{trait.icon}</div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2A1F18]/65">
                  {trait.label}
                </span>
                <p className="mt-1 font-serif text-lg font-bold text-[#2A1F18] sm:text-xl">
                  {trait.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
