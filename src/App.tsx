import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { CartDrawer, type CartItem } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroCanvasSection } from './components/HeroCanvasSection'
import { HowItsMadeSection } from './components/HowItsMadeSection'
import { MeetKunjuSection } from './components/MeetKunjuSection'
import { PageLoader } from './components/PageLoader'
import { ShopSection } from './components/ShopSection'
import type { PackWeight, Product } from './data/products'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [heroRevealed, setHeroRevealed] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)
  const [isHeroReady, setIsHeroReady] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    let isLocked = false

    const preventWhileLocked = (e: Event) => {
      if (isLocked) {
        e.preventDefault()
      }
    }

    const preventKeyScrollWhileLocked = (e: KeyboardEvent) => {
      if (!isLocked) return
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' '].includes(e.key)) {
        e.preventDefault()
      }
    }

    const handleScrollLock = (e: Event) => {
      const { locked, snapTarget } = (
        e as CustomEvent<{ locked: boolean; snapTarget?: HTMLElement }>
      ).detail

      if (locked) {
        isLocked = true
        if (snapTarget) {
          // Stop any existing user wheel/momentum first, then glide smoothly with Lenis lock
          lenis.stop()
          lenis.start()
          lenis.scrollTo(snapTarget, {
            duration: 0.65,
            lock: true,
            force: true,
            onComplete: () => {
              if (isLocked) {
                lenis.stop()
              }
            },
          })
        } else {
          lenis.stop()
        }
      } else {
        isLocked = false
        lenis.start()
      }
    }

    window.addEventListener('kaaya:scroll-lock', handleScrollLock)
    window.addEventListener('wheel', preventWhileLocked, { passive: false })
    window.addEventListener('touchmove', preventWhileLocked, { passive: false })
    window.addEventListener('keydown', preventKeyScrollWhileLocked)

    return () => {
      window.removeEventListener('kaaya:scroll-lock', handleScrollLock)
      window.removeEventListener('wheel', preventWhileLocked)
      window.removeEventListener('touchmove', preventWhileLocked)
      window.removeEventListener('keydown', preventKeyScrollWhileLocked)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  const handleAddToCart = (product: Product, weight: PackWeight) => {
    const key = `${product.id}-${weight}`
    const unitPrice = product.prices[weight]

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { key, product, weight, unitPrice, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key))
  }

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div id="top" className="min-h-screen bg-[#F3B51A] text-[#2A1F18]">
      <PageLoader progress={loadProgress} isReady={isHeroReady} />

      <Header
        cartCount={totalCount}
        forceFullHeader={heroRevealed}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <HeroCanvasSection
          onReveal={() => setHeroRevealed(true)}
          onLoadProgress={setLoadProgress}
          onReady={() => setIsHeroReady(true)}
        />
        <HowItsMadeSection />
        <ShopSection onAddToCart={handleAddToCart} />
        <MeetKunjuSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  )
}

export default App
