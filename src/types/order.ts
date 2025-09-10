export interface Order {
  id: string
  orderNumber: string
  status: OrderStatus
  subtotal: number
  tax: number
  shipping: number
  total: number
  currency: string
  paymentStatus: PaymentStatus
  paymentMethod?: string
  paymentIntentId?: string
  shippingAddress: Address
  billingAddress: Address
  notes?: string
  createdAt: Date
  updatedAt: Date
  userId: string
  user: User
  items: OrderItem[]
}

export interface OrderItem {
  id: string
  quantity: number
  price: number
  createdAt: Date
  orderId: string
  productId: string
  product: Product
}

export interface Address {
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}

export interface User {
  id: string
  email: string
  name?: string
  image?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  slug: string
  price: number
  images: ProductImage[]
}

export interface ProductImage {
  id: string
  url: string
  alt?: string
  isPrimary: boolean
}

export enum OrderStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  PROCESSING = "PROCESSING",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED"
}

export enum PaymentStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  FAILED = "FAILED",
  REFUNDED = "REFUNDED",
  PARTIALLY_REFUNDED = "PARTIALLY_REFUNDED"
}
