import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | string, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(Number(price))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date))
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function generateOrderNumber() {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `JH-${timestamp}-${random}`.toUpperCase()
}

export function calculateTax(amount: number, taxRate = 0.08) {
  return Math.round(amount * taxRate * 100) / 100
}

export function calculateShipping(amount: number) {
  if (amount >= 100) return 0 // Free shipping over $100
  if (amount >= 50) return 5.99 // Reduced shipping
  return 9.99 // Standard shipping
}
