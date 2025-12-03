import Image from '@/components/image'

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
        <div className="flex flex-col gap-4 md:flex-row">
            {/* Thumbnails - Hidden on mobile */}
            <div className="hidden flex-col gap-4 md:flex">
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
                            src={
                                gallery.file?.link || '/images/placeholder.webp'
                            }
                            alt={`Thumbnail ${idx}`}
                            className="h-full w-full object-cover"
                        />
                    </div>
                ))}
            </div>

            {/* Main Image */}
            {mainImage ? (
                <div className="relative h-[400px] w-full rounded-2xl md:h-[600px] md:rounded-[20px] md:bg-[#F2F2F2]">
                    <Image
                        src={mainImage}
                        alt={productName}
                        width={600}
                        height={600}
                        h_={500}
                        w_={500}
                        placeholder="empty"
                        className="h-full w-full object-contain"
                    />
                </div>
            ) : null}
        </div>
    )
}
