import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD, type PackWeight, type Product } from '../data/products'

export interface CartItem {
  key: string
  product: Product
  weight: PackWeight
  unitPrice: number
  quantity: number
}

interface CartDrawerProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onUpdateQuantity: (key: string, delta: number) => void
  onRemoveItem: (key: string) => void
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FAF5E4] text-[#2A1F18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#2A1F18]/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#1B331F]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold">Your Crunch Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-[#2A1F18]/70 transition-colors hover:bg-[#2A1F18]/10 hover:text-[#2A1F18]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-[#2A1F18]/10 bg-[#F2ECD9] px-5 py-3">
          <p className="text-xs font-medium text-[#2A1F18]/85">
            {remainingForFreeShipping === 0
              ? 'You unlocked free shipping across India!'
              : `Add ₹${remainingForFreeShipping} more for free shipping across India`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#2A1F18]/15">
            <div
              className="h-full rounded-full bg-[#1B331F] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#2A1F18]/30" aria-hidden="true" />
              <p className="mt-3 font-serif text-lg font-semibold">Your cart is empty</p>
              <p className="mt-1 text-sm text-[#5C4E42]">
                Pick a flavour from our Kerala banana chip collection.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center gap-4 rounded-xl border border-[#2A1F18]/10 bg-white/60 p-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-16 w-14 shrink-0 rounded-lg bg-[#E3DFCF] object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-serif text-base font-bold text-[#2A1F18]">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-[#5C4E42]">
                      {item.weight} · ₹{item.unitPrice}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#2A1F18]/20 bg-[#FAF5E4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          className="cursor-pointer p-1.5 text-[#2A1F18] hover:text-[#1B331F]"
                          aria-label={`Decrease ${item.product.name} quantity`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          className="cursor-pointer p-1.5 text-[#2A1F18] hover:text-[#1B331F]"
                          aria-label={`Increase ${item.product.name} quantity`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="cursor-pointer p-1 text-[#5C4E42] transition-colors hover:text-red-700"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <span className="font-serif text-base font-bold text-[#2A1F18]">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#2A1F18]/10 bg-[#FAF5E4] px-5 py-4">
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Subtotal</span>
              <span className="font-serif text-xl font-bold">₹{subtotal}</span>
            </div>
            <button
              type="button"
              className="mt-4 w-full cursor-pointer rounded-full bg-[#1B331F] py-3 text-sm font-semibold text-[#FAF5E4] transition-colors hover:bg-[#25442a]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
