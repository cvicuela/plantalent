import type { FeeBreakdown } from '@/types'

export function calculateFees(basePrice: number, isAd = false): FeeBreakdown {
  const commissionRate = isAd
    ? parseFloat(process.env.APP_AD_COMMISSION || '0.01')
    : parseFloat(process.env.APP_COMMISSION_INITIAL || '0.15')

  const protectionRate = parseFloat(process.env.APP_PROTECTION_FEE || '0.03')

  const commissionAmount = parseFloat((basePrice * commissionRate).toFixed(2))
  const protectionFee = parseFloat((basePrice * protectionRate).toFixed(2))
  const totalPaid = parseFloat((basePrice + protectionFee).toFixed(2))
  const supplierNet = parseFloat((basePrice - commissionAmount).toFixed(2))
  const platformNet = parseFloat((commissionAmount + protectionFee).toFixed(2))

  return {
    basePrice,
    commissionRate,
    commissionAmount,
    protectionFee,
    totalPaid,
    supplierNet,
    platformNet,
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-DO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}
