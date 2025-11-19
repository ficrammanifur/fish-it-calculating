import * as React from "react"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <div
      className={`inline-block h-6 w-6 animate-spin rounded-full border-2 border-teal-400 border-r-transparent ${className}`}
      {...props}
    />
  )
}
