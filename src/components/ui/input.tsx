import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
    "border-input, h-12, bg-[#f0f0f5] rounded",          // Default styles
    "focus-visible:border-ring...",        // Focus styles
    "aria-invalid:border-destructive...",  // Error styles
    className                               // Custom overrides from props
)}
      {...props}
    />
  )
}

export { Input }
