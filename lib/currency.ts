/**
 * Currency Utility - Supports dynamic currency from settings
 * Handles all price formatting and conversions
 */

export const CURRENCY = {
  code: 'INR',
  symbol: '₹',
  locale: 'en-IN'
}

/**
 * Format price with dynamic currency settings
 * @param price - Price amount
 * @param currencySymbol - Currency symbol from settings (default: ₹)
 * @returns Formatted price string
 */
export function formatPrice(price: number, currencySymbol: string = '₹'): string {
  // If using INR, use proper Indian formatting
  if (currencySymbol === '₹') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(price)
  }
  
  // For other currencies, use simple formatting
  return `${currencySymbol}${price.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  })}`
}

/**
 * Format price with compact notation for large numbers
 * @param price - Price in INR
 * @returns Formatted price string (e.g., ₹1.5L, ₹2.3K)
 */
export function formatCompactPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)}Cr`
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)}L`
  }
  if (price >= 1000) {
    return `₹${(price / 1000).toFixed(1)}K`
  }
  return formatPrice(price)
}

/**
 * Parse price string to number
 * @param priceString - Price string with or without currency symbol
 * @returns Numeric price value
 */
export function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace(/[₹,\s]/g, ''))
}

/**
 * Calculate tax (e.g., GST for India)
 * @param amount - Base amount
 * @param taxRate - Tax rate from settings (default 18%)
 * @returns Tax amount
 */
export function calculateTax(amount: number, taxRate: number = 18): number {
  return (amount * taxRate) / 100
}

/**
 * Calculate total with tax
 * @param amount - Base amount
 * @param taxRate - Tax rate from settings (default 18%)
 * @returns Total amount including tax
 */
export function calculateTotalWithTax(amount: number, taxRate: number = 18): number {
  return amount + calculateTax(amount, taxRate)
}

// Legacy function names for backward compatibility
export const calculateGST = calculateTax
export const calculateTotalWithGST = calculateTotalWithTax
