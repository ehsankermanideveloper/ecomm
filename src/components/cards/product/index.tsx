import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import ProductDetailsCard from '@/components/productList/products/ProductDetailsCard'
import { ProductPLP } from '@/queries/productList/getProductList'

export default function CardProduct({
    gallery,
    colorOptions,
    formattedPrice,
    review,
    title,
}: ProductPLP) {
    return (
        <div className="grid grid-cols-12  w-full gap-3 border-[1px] rounded-md border-gray-300 p-5 hover:shadow-2xl">
            <div className="col-span-12 max-w-64 overflow-hidden rounded-2xl lg:w-full">
                <Image
                    src={gallery?.[0]?.url || ''}
                    alt=""
                    priority={false}
                    width={360}
                    height={360}
                    className="aspect-square w-full"
                />
                <ColorBullets colors={colorOptions || []} />
            </div>

            <ProductDetailsCard

                direction="horizontal"
                formattedPrice={formattedPrice}
                review={review}
                title={title}
            />
        </div>
    )
}
