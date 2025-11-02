import { Skeleton } from "@/components/ui/skeleton"

export default function LanguagesLoading() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <Skeleton className="h-10 w-64 mx-auto mb-4" />
        <Skeleton className="h-5 w-96 mx-auto" />
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <Skeleton className="h-10 w-full" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="h-10 w-[180px]" />
          <Skeleton className="h-10 w-[180px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
        <div className="md:col-span-2">
          <Skeleton className="h-[600px] w-full rounded-lg" />
        </div>
        <div className="md:col-span-4">
          <Skeleton className="h-[800px] w-full rounded-lg" />
        </div>
      </div>
    </div>
  )
}
