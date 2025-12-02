import { NoteRemove } from 'iconsax-react'

interface ProductTitleSectionProps {
    brandTitle?: string
    productName: string
    price?: number
    currencySymbol: string
}

export default function ProductTitleSection({
    brandTitle,
    productName,
    price,
    currencySymbol,
}: ProductTitleSectionProps) {
    return (
        <section className="flex gap-4">
            <div className="flex flex-1 flex-col gap-4">
                <div className="flex flex-1 flex-col gap-2">
                    {brandTitle && (
                        <span className="text-base font-semibold text-warning-600 underline">
                            {brandTitle}
                        </span>
                    )}
                    <h1 className="line-clamp-2 text-lg font-semibold text-grayscale-950 md:text-xl">
                        {productName}
                    </h1>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                        <svg
                            className="h-5 w-5 text-yellow-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-base font-normal text-grayscale-950">
                            0
                        </span>
                    </div>
                    <span className="text-base font-normal text-grayscale-700">
                        (0 نظر)
                    </span>
                </div>

                {/* Price */}
                {price && (
                    <div className="hidden md:block">
                        <span className="text-2xl font-bold text-grayscale-950">
                            {price.toLocaleString('fa-AF')} {currencySymbol}
                        </span>
                    </div>
                )}
            </div>

            {/* Right side icons */}
            <div className="hidden flex-col gap-4 lg:flex">
                <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                </button>

                <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <circle cx={18} cy={5} r={3} />
                        <circle cx={6} cy={12} r={3} />
                        <circle cx={18} cy={19} r={3} />
                        <path d="m8.59 13.51 6.83 3.98" />
                        <path d="m15.41 6.51-6.82 3.98" />
                    </svg>
                </button>

                <button className="flex h-11 w-11 items-center justify-center rounded-full bg-base-white text-grayscale-600 shadow-sm">
                    <NoteRemove size="24" />
                </button>
            </div>
        </section>
    )
}
