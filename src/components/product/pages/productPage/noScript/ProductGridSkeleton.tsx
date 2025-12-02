interface ProductGridSkeletonProps {
    title: string
    description?: string
    itemCount?: number
}

export default function ProductGridSkeleton({
    title,
    description,
    itemCount = 10,
}: ProductGridSkeletonProps) {
    return (
        <div className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-grayscale-950">
                {title}
            </h2>
            {description && (
                <p className="mb-4 text-sm text-grayscale-600">{description}</p>
            )}

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {Array.from({ length: itemCount }).map((_, index) => (
                    <div key={index} className="group cursor-pointer">
                        <div className="aspect-square animate-pulse overflow-hidden rounded-lg bg-gray-200">
                            {/* Placeholder for image */}
                        </div>
                        <div className="mt-2">
                            <div className="mb-2 h-4 animate-pulse rounded bg-gray-200"></div>
                            <div className="h-3 w-3/4 animate-pulse rounded bg-gray-200"></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 text-center">
                <div className="inline-block h-8 w-24 animate-pulse rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium"></div>
            </div>
        </div>
    )
}
