import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product, ProductVariant } from '@/types/product'

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void
  removeItem: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void
  clearCart: () => void
  toggleCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1, variant) => {
        const items = get().items
        const existingItemIndex = items.findIndex(
          item => item.product.id === product.id && 
          (!variant || item.selectedVariant?.id === variant.id)
        )
        
        if (existingItemIndex > -1) {
          const updatedItems = [...items]
          updatedItems[existingItemIndex].quantity += quantity
          set({ items: updatedItems })
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${variant?.id || 'default'}`,
            product,
            quantity,
            selectedVariant: variant
          }
          set({ items: [...items, newItem] })
        }
      },
      
      removeItem: (productId, variantId) => {
        const items = get().items
        const filteredItems = items.filter(
          item => !(item.product.id === productId && 
          (!variantId || item.selectedVariant?.id === variantId))
        )
        set({ items: filteredItems })
      },
      
      updateQuantity: (productId, quantity, variantId) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId)
          return
        }
        
        const items = get().items
        const updatedItems = items.map(item =>
          item.product.id === productId && 
          (!variantId || item.selectedVariant?.id === variantId)
            ? { ...item, quantity }
            : item
        )
        set({ items: updatedItems })
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          const price = item.selectedVariant?.price || item.product.price
          return total + (price * item.quantity)
        }, 0)
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items })
    }
  )
)
