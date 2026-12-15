import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Alert({ className, role = 'alert', ...props }: ComponentProps<'div'>) {
  return <div data-slot="alert" role={role} className={cn('rounded-md border border-border bg-muted p-4 text-sm', className)} {...props} />
}
