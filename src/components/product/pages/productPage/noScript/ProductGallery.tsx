interface ProductGalleryProps {
    galleries: { file: { link: string } }[]
    productName: string
}

export default function ProductGallery({
    galleries,
    productName,
}: ProductGalleryProps) {
    const thumbnails = galleries?.slice(0, 3) || []
    const mainImage = galleries?.[0]?.file?.link

    return (
        <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-4">
                {thumbnails.map((gallery, idx) => (
                    <div
                        key={idx}
                        className={`h-[138px] w-[138px] overflow-hidden rounded-2xl border bg-[#F2F2F2] ${
                            idx === 0
                                ? 'border-primary-500'
                                : 'border-transparent'
                        }`}
                    >
                        <img
                            src={gallery.file?.link}
                            alt={`Thumbnail ${idx}`}
                            className="h-full w-full object-cover"
                        />
                    </div>
                ))}
            </div>

            {/* Main Image */}
            {mainImage ? (
                <div className="relative h-[600px] w-full rounded-[20px] bg-[#F2F2F2]">
                    <img
                        src={mainImage}
                        alt={productName}
                        className="h-full w-full object-contain"
                    />
                </div>
            ) : null}
        </div>
    )
}
