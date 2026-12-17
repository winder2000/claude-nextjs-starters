import { cn } from "@/lib/utils"

interface PageContainerProps extends React.ComponentProps<"div"> {
  /** 최대 너비 preset */
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

const sizeMap = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
}

function PageContainer({ size = "lg", className, ...props }: PageContainerProps) {
  return (
    <div
      data-slot="page-container"
      className={cn("mx-auto w-full px-4 py-8 sm:px-6 lg:py-12", sizeMap[size], className)}
      {...props}
    />
  )
}

export { PageContainer }
