import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface CartItem {
  id: string
  name: string
  price: number
  image?: string
  quantity: number
  brand: string
  category: string
  variantSku?: string
  variantName?: string
  freeShipping?: boolean
  shippingCost?: number
}

interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
  addItem: (product: Omit<CartItem, "quantity">, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getItem: (productId: string) => CartItem | undefined
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,
      
      addItem: (product, quantity = 1) => {
        const items = get().items
        const existingItem = items.find((item) => 
          item.id === product.id && item.variantSku === product.variantSku
        )
        
        let newItems: CartItem[]
        if (existingItem) {
          newItems = items.map((item) =>
            item.id === product.id && item.variantSku === product.variantSku
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        } else {
          newItems = [...items, { ...product, quantity }]
        }
        
        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ items: newItems, total, itemCount })
      },
      
      removeItem: (productId) => {
        const items = get().items.filter((item) => item.id !== productId)
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ items, total, itemCount })
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        
        const items = get().items.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ items, total, itemCount })
      },
      
      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 })
      },
      
      getItem: (productId) => {
        return get().items.find((item) => item.id === productId)
      },
    }),
    {
      name: "cart-storage",
    }
  )
)