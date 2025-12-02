interface MobileGalleryProps {
    galleries: { file: { link: string } }[]
    productName: string
}

export default function MobileGallery({
    galleries,
    productName,
}: MobileGalleryProps) {
    const mainImage = galleries?.[0]?.file?.link

    return (
        <div className="w-full">
            {/* Main Image */}
            {mainImage ? (
                <div className="relative box-border h-[400px] w-full rounded-[20px] bg-gray-100 p-5">
                    <img
                        src={mainImage}
                        alt={productName}
                        className="h-full w-full rounded-lg object-contain"
                    />
                </div>
            ) : null}
        </div>
    )
}
