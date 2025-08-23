import ProductPageSkeleton from '@/components/product/pages/desktop/ProductPageSkeleton'

export default function Loading() {
  return (
    <main className="p-4">
      {/* اسکلتون بنر */}
      <div className="w-full h-48 bg-gray-200 animate-pulse rounded-lg mb-6" />

      {/* اسکلتون محصولات */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-40 bg-gray-200 animate-pulse rounded-lg"
          />
        ))}
      </div>
    </main>
  )
}