import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import {
  PACK_WEIGHTS,
  PRODUCTS,
  type PackWeight,
  type Product,
} from '../data/products'

gsap.registerPlugin(ScrollTrigger)

interface ShopSectionProps {
  onAddToCart: (product: Product, weight: PackWeight) => void
}

// Horizontal start offsets (px) for the 4 cards on desktop.
// Outer cards travel further than inner cards, so all four glide
// into their grid slots together and land at the same moment.
const DESKTOP_OFFSETS = [-260, -120, 120, 260]

export function ShopSection({ onAddToCart }: ShopSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const [selectedWeights, setSelectedWeights] = useState<Record<string, PackWeight>>(() =>
    Object.fromEntries(PRODUCTS.map((product) => [product.id, '150 g'])),
  )
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    const gridEl = gridRef.current
    if (!sectionEl || !gridEl) return

    const cards = cardRefs.current.filter(Boolean) as HTMLElement[]
    const mm = gsap.matchMedia()

    // ---------- Heading (simple one-shot reveal) ----------
    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }

    // ---------- Desktop: left cards from left, right cards from right -> center ----------
    // Scrubbed to scroll (not time based), so the motion follows the scroll
    // smoothly and is finished by the time the cards are fully on screen.
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: gridEl,
          start: 'top 100%', // cards begin moving the moment they enter the viewport
          end: 'top 40%', // and are settled in place here
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(
        cards,
        { x: (i: number) => DESKTOP_OFFSETS[i] ?? 0 },
        { x: 0, duration: 1, ease: 'power2.out' },
        0,
      ).fromTo(
        cards,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: 'power1.out' },
        0,
      )

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
        gsap.set(cards, { clearProps: 'transform,opacity' })
      }
    })

    // ---------- Tablet / mobile: simple rise-in per card ----------
    mm.add('(max-width: 1023px)', () => {
      const tweens = cards.map((cardEl) =>
        gsap.fromTo(
          cardEl,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          },
        ),
      )

      return () => {
        tweens.forEach((t) => {
          t.scrollTrigger?.kill()
          t.kill()
        })
        gsap.set(cards, { clearProps: 'transform,opacity' })
      }
    })

    return () => {
      mm.revert()
      gsap.killTweensOf(headingRef.current)
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === sectionEl) st.kill()
      })
    }
  }, [])

  const handleWeightChange = (productId: string, weight: PackWeight) => {
    setSelectedWeights((prev) => ({ ...prev, [productId]: weight }))
  }

  const handleAdd = (product: Product, weight: PackWeight) => {
    onAddToCart(product, weight)
    setRecentlyAddedId(product.id)
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current))
    }, 900)
  }

  return (
    <section
      ref={sectionRef}
      id="shop"
      className="w-full overflow-x-clip bg-[#F3B51A] px-4 pb-20 pt-24 text-[#2A1F18] sm:px-6 sm:pb-24 sm:pt-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div ref={headingRef} className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-bold tracking-tight text-[#2A1F18] sm:text-5xl">
            Pick your crunch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2A1F18]/80 sm:text-base">
            Four flavours, all fried in coconut oil. Free shipping across India on orders over ₹499.
          </p>
        </div>

        {/* 4-Column Product Grid */}
        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRODUCTS.map((product, index) => {
            const activeWeight = selectedWeights[product.id] ?? '150 g'
            const price = product.prices[activeWeight]
            const isAdded = recentlyAddedId === product.id

            return (
              /*
                Outer wrapper = GSAP animates THIS (transform + opacity).
                It must NOT have any CSS transform transition, otherwise the
                browser fights GSAP and the movement looks laggy/jerky.
                The hover lift lives on the inner card instead.
              */
              <div
                key={product.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className="will-change-transform"
              >
                <article className="group flex h-full flex-col rounded-2xl bg-[#FAF5E4] p-4 shadow-md shadow-black/10 transition-transform duration-300 hover:-translate-y-1 sm:p-5">
                  {/* Packet Image Area (popping above card top edge) */}
                  <div className="relative flex h-44 items-end justify-center rounded-xl bg-[#E3DFCF] px-4 pb-3 sm:h-48">
                    <img
                      src={product.image}
                      alt={`${product.name} banana chips packet`}
                      className="-mt-12 h-52 w-auto object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-105 sm:h-56"
                    />
                  </div>

                  {/* Title & Description */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="font-serif text-xl font-bold text-[#2A1F18]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#5C4E42] sm:text-sm">
                      {product.description}
                    </p>
                  </div>

                  {/* Weight Selector */}
                  <div
                    role="group"
                    aria-label={`Select weight for ${product.name}`}
                    className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-[#2A1F18]/15 bg-[#F2ECD9] p-1"
                  >
                    {PACK_WEIGHTS.map((weight) => {
                      const isSelected = activeWeight === weight
                      return (
                        <button
                          key={weight}
                          type="button"
                          onClick={() => handleWeightChange(product.id, weight)}
                          className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${isSelected
                            ? 'bg-[#3A281E] text-[#FAF5E4] shadow-sm'
                            : 'text-[#2A1F18]/75 hover:text-[#2A1F18]'
                            }`}
                        >
                          {weight}
                        </button>
                      )
                    })}
                  </div>

                  {/* Price & Add to Cart CTA */}
                  <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                    <span className="font-serif text-xl font-bold text-[#2A1F18]">
                      ₹{price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(product, activeWeight)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 sm:text-sm ${isAdded
                        ? 'bg-[#1B331F] text-[#FAF5E4]'
                        : 'bg-[#F3B51A] text-[#2A1F18] hover:bg-[#e5a812]'
                        }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to cart</span>
                      )}
                    </button>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
