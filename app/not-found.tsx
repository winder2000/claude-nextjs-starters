import Link from "next/link"
import { EmptyState } from "@/components/ui/empty-state"
import { FileSearch } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[400px] items-center justify-center px-4">
      <EmptyState
        icon={FileSearch}
        title="페이지를 찾을 수 없습니다"
        description="요청하신 페이지가 존재하지 않거나 이동되었습니다."
        action={
          <Link href="/" className={buttonVariants()}>
            홈으로 돌아가기
          </Link>
        }
      />
    </div>
  )
}
