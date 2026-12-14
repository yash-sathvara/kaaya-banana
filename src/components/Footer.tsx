import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import packetYellow from '../assets/images/packet-yellow.png'

const QUICK_LINKS = [
  { label: "How it's made", href: '#how-its-made' },
  { label: 'Shop', href: '#shop' },
  { label: 'Kunju', href: '#meet-kunju' },
]

function FloatingChipSlice({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none absolute select-none text-[#F3B51A]/15 blur-[1px] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="34" fill="currentColor" />
      <circle cx="40" cy="40" r="24" stroke="#1B331F" strokeWidth="1.5" strokeOpacity="0.35" />
      <path
        d="M40 31v18M32 36l16 8M48 36l-16 8"
        stroke="#1B331F"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative w-full overflow-hidden bg-[#1B331F] px-4 pb-10 pt-16 text-[#FAF5E4] sm:px-6 sm:pt-20 lg:px-8">
      {/* Subtle floating banana chip slices */}
      <FloatingChipSlice className="left-1/3 top-4 h-20 w-20 -rotate-12" />
      <FloatingChipSlice className="left-[46%] top-12 h-12 w-12 rotate-12" />
      <FloatingChipSlice className="bottom-12 right-12 h-16 w-16 rotate-6" />
      <FloatingChipSlice className="bottom-6 left-10 h-14 w-14 -rotate-6" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          {/* Left Column: Brand + Newsletter */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block font-serif text-4xl font-bold tracking-tight text-[#F3B51A] sm:text-5xl"
            >
              Kaaya
            </a>
            <p className="mt-2 text-sm text-[#FAF5E4]/85">
              Kerala banana chips, fried in coconut oil.
            </p>

            <div className="mt-7">
              <p className="text-xs font-medium tracking-wide text-[#FAF5E4]/75">
                Get first dibs on new flavours
              </p>

              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#F3B51A]/40 bg-[#F3B51A]/15 px-4 py-2 text-sm font-medium text-[#F3B51A]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>You&apos;re on the list!</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-3 flex max-w-sm items-center gap-2.5"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-full border border-[#FAF5E4]/25 bg-transparent px-4 py-2.5 text-sm text-[#FAF5E4] placeholder:text-[#FAF5E4]/45 focus:border-[#F3B51A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 cursor-pointer rounded-full bg-[#F3B51A] px-5 py-2.5 text-sm font-semibold text-[#1B331F] transition-colors hover:bg-[#f7c137] active:scale-95"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Center Column: Quick Links */}
          <div className="md:col-span-3 md:justify-self-center">
            <h3 className="font-serif text-base font-bold text-[#FAF5E4]">
              Quick links
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#FAF5E4]/80 transition-colors hover:text-[#F3B51A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Packet Visual */}
          <div className="flex items-center justify-center md:col-span-4 md:justify-end">
            <img
              src={packetYellow}
              alt="Kaaya Classic Salted Kerala Banana Chips"
              className="h-48 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:h-56"
            />
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAF5E4]/10 pt-6 text-xs text-[#FAF5E4]/55 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Kaaya. Handcrafted in Kerala.</p>
          <p>Pure Nendran bananas &middot; 100% coconut oil</p>
        </div>
      </div>
    </footer>
  )
}
