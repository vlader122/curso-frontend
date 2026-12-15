import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input data-slot="input" className={cn('min-h-11 w-full min-w-0 rounded-md border border-control-border bg-card px-3 text-base outline-offset-2 placeholder:text-muted-foreground aria-invalid:border-error-border', className)} {...props} />
}
