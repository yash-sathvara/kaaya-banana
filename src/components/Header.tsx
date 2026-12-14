import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import bananaLogo from '../assets/images/banana-logo.png'
import bananaLogoName from '../assets/images/banana-logo-name.png'

interface NavItem {
  label: string
  href: string
}

interface HeaderProps {
  cartCount?: number
  onCartClick?: () => void
}

const NAV_ITEMS: NavItem[] = [
  { label: "How it's made", href: '#how-its-made' },
  { label: 'Shop', href: '#shop' },
  { label: 'Meet Kunju', href: '#meet-kunju' },
]

export function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  const [showFullHeader, setShowFullHeader] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero')
      if (!heroEl) {
        setShowFullHeader(true)
        return
      }

      const rect = heroEl.getBoundingClientRect()
      const scrollable = Math.max(1, heroEl.offsetHeight - window.innerHeight)
      const heroProgress = -rect.top / scrollable

      const isFull = heroProgress >= 0.55
      setShowFullHeader(isFull)
      if (!isFull) {
        setMobileMenuOpen(false)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-[#FAF5E4] transition-all duration-300 ${
        showFullHeader
          ? 'border-b border-white/10 bg-[#1B331F] shadow-lg shadow-black/20'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-20">
        {/* Brand Logo: icon-only during hero intro, full wordmark after */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E4]/60"
          aria-label="Kaaya Home"
        >
          <img
            src={showFullHeader ? bananaLogoName : bananaLogo}
            alt="Kaaya"
            className="h-9 w-auto object-contain transition-opacity duration-300 sm:h-10"
          />
        </a>

        {/* Desktop Navigation + Cart Pill */}
        <div
          className={`hidden items-center gap-7 transition-opacity duration-300 md:flex ${
            showFullHeader ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          aria-hidden={!showFullHeader}
        >
          <nav aria-label="Primary" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium tracking-wide text-[#FAF5E4]/90 transition-colors duration-200 hover:text-[#F3B51A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onCartClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF5E4] px-4 py-1.5 text-sm font-semibold text-[#1B331F] shadow-sm transition-transform duration-200 hover:scale-[1.03] hover:bg-white active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B331F] px-1.5 text-xs font-bold text-[#FAF5E4]">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Actions: Cart Pill + Menu Toggle */}
        <div
          className={`flex items-center gap-3 transition-opacity duration-300 md:hidden ${
            showFullHeader ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          aria-hidden={!showFullHeader}
        >
          <button
            type="button"
            onClick={onCartClick}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FAF5E4] px-3.5 py-1.5 text-xs font-semibold text-[#1B331F] shadow-sm"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1B331F] px-1 text-[10px] font-bold text-[#FAF5E4]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#FAF5E4] transition-colors hover:bg-white/10"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {showFullHeader && mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#1B331F] px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#FAF5E4]/95 transition-colors hover:bg-white/10 hover:text-[#F3B51A]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
