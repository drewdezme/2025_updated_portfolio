import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn('min-w-0 flex-1 rounded-lg border-[1.5px] border-field bg-bg px-3.5 py-3 text-[17px] text-ink placeholder:text-muted placeholder:opacity-100', className)}
      {...props}
    />
  ),
)
Input.displayName = 'Input'
