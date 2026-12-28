import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-ink font-bold text-bg',
        outline: 'border-[1.5px] border-field bg-card text-ink',
        night: 'bg-[#F2F2F2] font-bold text-[#0A0A0A]',
        nightOutline: 'border-[1.5px] border-[#8A9198] bg-[rgba(11,12,14,.6)] text-[#F2F2F2]',
      },
      size: { default: 'min-h-[50px] px-5 text-[17px]', lg: 'min-h-[54px] px-6 text-[18px]', icon: 'h-12 w-12' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return <Comp ref={ref} type={asChild ? undefined : type ?? 'button'} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  },
)
Button.displayName = 'Button'
