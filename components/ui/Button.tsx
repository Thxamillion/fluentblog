import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        className={cn(
          // Base styles matching Fluent design
          'inline-flex items-center justify-center gap-2 rounded-btn font-medium transition-all duration-200',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:-translate-y-0.5 active:translate-y-0',
          'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2',

          // Size variants
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },

          // Style variants matching Fluent buttons
          {
            // Primary - matches your Fluent primary button
            'bg-primary text-white hover:bg-primary-600 shadow-sm': variant === 'primary',

            // Secondary - light background
            'bg-gray-100 text-gray-800 hover:bg-gray-200 shadow-sm': variant === 'secondary',

            // Ghost - transparent background
            'bg-transparent text-primary hover:bg-primary/10': variant === 'ghost',

            // Outline - bordered
            'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50': variant === 'outline',
          },

          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }