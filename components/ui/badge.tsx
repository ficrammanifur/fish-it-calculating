import * as React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

function Badge({
  className = '',
  variant = 'default',
  ...props
}: BadgeProps) {
  const variants = {
    default: 'border border-transparent bg-teal-900 text-teal-50',
    secondary: 'border border-transparent bg-slate-800 text-slate-50',
    destructive: 'border border-transparent bg-red-900 text-red-50',
    outline: 'text-foreground border border-slate-700',
  }

  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${
        variants[variant]
      } ${className}`}
      {...props}
    />
  )
}

export { Badge }
