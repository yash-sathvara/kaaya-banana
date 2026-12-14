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

export function ShopSection({ onAddToCart }: ShopSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const [selectedWeights, setSelectedWeights] = useState<Record<string, PackWeight>>(() =>
    Object.fromEntries(PRODUCTS.map((product) => [product.id, '150 g'])),
  )
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const ctx = gsap.context(() => {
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
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }

      cardRefs.current.forEach((cardEl, index) => {
        if (!cardEl) return
        const fromLeft = index < 2
        // Slight stagger from outer/inner pair so they land together smoothly
        const delay = index === 1 || index === 2 ? 0 : 0.08

        gsap.fromTo(
          cardEl,
          {
            opacity: 0,
            x: fromLeft ? -140 : 140,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    }, sectionRef)

    return () => ctx.revert()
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
      className="w-full overflow-hidden bg-[#F3B51A] px-4 pb-20 pt-24 text-[#2A1F18] sm:px-6 sm:pb-24 sm:pt-28 lg:px-8"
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
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, index) => {
            const activeWeight = selectedWeights[product.id] ?? '150 g'
            const price = product.prices[activeWeight]
            const isAdded = recentlyAddedId === product.id

            return (
              <article
                key={product.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className="group flex flex-col rounded-2xl bg-[#FAF5E4] p-4 shadow-md shadow-black/10 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
              >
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
            )
          })}
        </div>
      </div>
    </section>
  )
}
