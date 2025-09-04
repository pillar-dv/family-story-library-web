import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const largeButtonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg text-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 min-h-[60px] px-8",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 hover:shadow-medium",
        secondary:
          "bg-secondary text-secondary-foreground shadow-soft hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        warm: "bg-warm-gradient text-primary-foreground shadow-soft hover:shadow-medium hover:scale-[1.02]",
        memory: "bg-memory-gradient text-foreground border-2 border-border hover:border-primary/30",
        family: "bg-family-gradient text-accent-foreground shadow-soft hover:shadow-medium"
      },
      size: {
        default: "min-h-[60px] px-8 py-4",
        lg: "min-h-[72px] px-10 py-5 text-xl",
        xl: "min-h-[84px] px-12 py-6 text-2xl",
        icon: "h-[60px] w-[60px] p-0"
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface LargeButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof largeButtonVariants> {
  asChild?: boolean
}

const LargeButton = React.forwardRef<HTMLButtonElement, LargeButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(largeButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
LargeButton.displayName = "LargeButton"

export { LargeButton, largeButtonVariants }