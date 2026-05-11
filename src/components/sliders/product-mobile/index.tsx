import Image from '@/components/image'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Button3dImage from '../../buttons/3d-image'
import ButtonChangeModel from '../../buttons/change-model'
import CarouselPagination from '../../carousels/carousel/Pagination'

type SliderProductMobileProps = {
    productSSR: GetProductBySlugResult
}

export default function SliderProductMobile({
    productSSR,
}: SliderProductMobileProps) {
    const { suggestedInstance } = useProductData()
    const product = productSSR?.product
    const galleries =
        suggestedInstance?.gallery ??
        suggestedInstance?.template?.gallery ??
        product?.galleries ??
        productSSR?.product?.galleries

    return (
        <div className="relative">
            <Swiper
                slidesPerView={1}
                modules={[Pagination]}
                pagination={{
                    el: '#slider-product-mobile',
                }}
                style={{
                    aspectRatio: 1.24375 / 1,
                }}
            >
                {galleries?.map((item, index) => (
                    <SwiperSlide
                        key={`slider-product-mobile-${index}`}
                        className="overflow-hidden rounded-2xl"
                    >
                         <Image
                   loading="lazy"
                            src={item?.file?.link}
                            priority={false}
                            width={600}
                            height={600}
                            h_={500}
                            w_={500}
                            className="mx-auto h-full w-auto"
                            alt={''}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselPagination
                paginateID="slider-product-mobile"
                style={1}
                className="bottom-1 start-[45%]"
            />

            {false && (
                <>
                    <ButtonChangeModel className="absolute start-4 top-4 z-10" />
                    <Button3dImage className="absolute end-4 top-4 z-10" />
                </>
            )}
        </div>
    )
}
