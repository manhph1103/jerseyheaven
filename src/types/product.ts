export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  comparePrice?: number
  sku?: string
  inventory: number
  isActive: boolean
  isFeatured: boolean
  weight?: number
  dimensions?: {
    width: number
    height: number
    length: number
  }
  tags: string[]
  metadata?: Record<string, any>
  createdAt: Date
  updatedAt: Date
  categoryId: string
  category: Category
  images: ProductImage[]
  variants: ProductVariant[]
}

export interface ProductImage {
  id: string
  url: string
  alt?: string
  width?: number
  height?: number
  isPrimary: boolean
  createdAt: Date
  productId: string
}

export interface ProductVariant {
  id: string
  name: string
  value: string
  price?: number
  sku?: string
  inventory: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  productId: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  createdAt: Date
  updatedAt: Date
  products: Product[]
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedVariant?: ProductVariant
}

export interface WishlistItem {
  id: string
  userId: string
  productId: string
  product: Product
  createdAt: Date
}
