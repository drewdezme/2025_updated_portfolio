import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cn } from '@/lib/utils'

export const Dialog = DialogPrimitive.Root
export const DialogTitle = DialogPrimitive.Title

export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fade fixed inset-0 z-40 bg-black/65" />
    <DialogPrimitive.Content
      ref={ref}
      aria-describedby={undefined}
      className={cn('fade fixed left-1/2 top-1/2 z-50 w-[calc(100%-20px)] max-w-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] shadow-2xl outline-none', className)}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
))
DialogContent.displayName = 'DialogContent'
