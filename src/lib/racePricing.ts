export const FIRST_CLASS_CENTS = 1500
export const ADDITIONAL_CLASS_CENTS = 500

export const PRICING_ROWS = [
  { classes: 1, dollars: 15 },
  { classes: 2, dollars: 20 },
  { classes: 3, dollars: 25 },
  { classes: 4, dollars: 30 },
  { classes: 5, dollars: 35 },
  { classes: 6, dollars: 40 },
] as const

export function registrationFeeCents(classCount: number): number {
  if (!Number.isInteger(classCount) || classCount < 0) {
    throw new Error('Invalid class count')
  }
  if (classCount === 0) return 0
  return FIRST_CLASS_CENTS + (classCount - 1) * ADDITIONAL_CLASS_CENTS
}

export function formatDollars(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`
}

export const PAY_AT_SHOP_NOTICE =
  'Payment is collected at the hobby shop on race day. Online registration saves your spot — you are not charged here.'
