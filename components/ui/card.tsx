import * as React from "react"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-lg border border-teal-900/30 bg-slate-900/50 text-white ${className}`}
    {...props}
  />
))
Card.displayName = "Card"

export { Card }
