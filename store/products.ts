import { create } from "zustand"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  brand: string
  category: string
  subcategory?: string
  stock: number
  specifications: Record<string, string>
  features: string[]
  tags: string[]
  status: "active" | "inactive" | "discontinued"
  rating?: number
  reviewCount?: number
}

export interface ProductFilters {
  category?: string
  brand?: string
  priceRange?: [number, number]
  inStock?: boolean
  rating?: number
  search?: string
}

interface ProductState {
  products: Product[]
  categories: Array<{ id: string; name: string; slug: string }>
  brands: Array<{ id: string; name: string; slug: string; logo?: string }>
  filters: ProductFilters
  loading: boolean
  error: string | null
  
  // Actions
  setProducts: (products: Product[]) => void
  setCategories: (categories: ProductState["categories"]) => void
  setBrands: (brands: ProductState["brands"]) => void
  setFilters: (filters: ProductFilters) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Getters
  getFilteredProducts: () => Product[]
  getProductsByBrand: (brand: string) => Product[]
  getProductsByCategory: (category: string) => Product[]
  getFeaturedProducts: () => Product[]
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  categories: [],
  brands: [],
  filters: {},
  loading: false,
  error: null,
  
  setProducts: (products) => set({ products }),
  setCategories: (categories) => set({ categories }),
  setBrands: (brands) => set({ brands }),
  setFilters: (filters) => set({ filters }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  getFilteredProducts: () => {
    const { products, filters } = get()
    let filtered = [...products]
    
    if (filters.search) {
      const search = filters.search.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          product.description.toLowerCase().includes(search) ||
          product.brand.toLowerCase().includes(search) ||
          product.tags.some((tag) => tag.toLowerCase().includes(search))
      )
    }
    
    if (filters.category) {
      filtered = filtered.filter((product) => product.category === filters.category)
    }
    
    if (filters.brand) {
      filtered = filtered.filter((product) => product.brand === filters.brand)
    }
    
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      filtered = filtered.filter((product) => product.price >= min && product.price <= max)
    }
    
    if (filters.inStock) {
      filtered = filtered.filter((product) => product.stock > 0)
    }
    
    if (filters.rating) {
      filtered = filtered.filter((product) => (product.rating || 0) >= filters.rating!)
    }
    
    return filtered.filter((product) => product.status === "active")
  },
  
  getProductsByBrand: (brand) => {
    const { products } = get()
    return products.filter(
      (product) => product.brand.toLowerCase() === brand.toLowerCase() && product.status === "active"
    )
  },
  
  getProductsByCategory: (category) => {
    const { products } = get()
    return products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase() && product.status === "active"
    )
  },
  
  getFeaturedProducts: () => {
    const { products } = get()
    return products
      .filter((product) => product.status === "active" && product.stock > 0)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 8)
  },
}))