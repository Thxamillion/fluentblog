import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'category'
  size?: 'sm' | 'md'
  children: React.ReactNode
}

export function Badge({
  className,
  variant = 'secondary',
  size = 'md',
  children,
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        // Base styles matching Fluent badges
        'inline-flex items-center justify-center font-medium rounded-badge',

        // Size variants
        {
          'px-2 py-1 text-xs': size === 'sm',
          'px-3 py-1.5 text-sm': size === 'md',
        },

        // Style variants matching Fluent design
        {
          // Primary - indigo theme
          'bg-primary/20 text-primary-700': variant === 'primary',

          // Secondary - neutral gray
          'bg-gray-100 text-gray-700': variant === 'secondary',

          // Success - green theme
          'bg-success/20 text-success-700': variant === 'success',

          // Category - dynamic colors (will be overridden by className)
          'bg-gray-100 text-gray-700': variant === 'category',
        },

        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}