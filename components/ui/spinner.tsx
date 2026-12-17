import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface SpinnerProps extends React.ComponentProps<"span"> {
  size?: "sm" | "md" | "lg"
}

const sizeMap = { sm: "size-3", md: "size-4", lg: "size-6" }

function Spinner({ className, size = "md", ...props }: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label="로딩 중"
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      <Loader2 className={cn("animate-spin text-muted-foreground", sizeMap[size])} />
    </span>
  )
}

export { Spinner }
