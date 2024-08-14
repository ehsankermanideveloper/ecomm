'use client'
import useLargeScreen from '@/hooks/useLargeScreen'
import { I3DCubeScan, ProfileAdd } from 'iconsax-react'
import { useState } from 'react'
import ButtonModal from '../button__modal'
import Image from '../image'
import Modal from '../modal'
import ModalProductGallery from '../modal__product-gallery'
import { type SliderProduct } from './type'
import { useQuery } from '@tanstack/react-query'
import productSlugId from '@/queries/product/productSlugId'
import { useParams } from 'next/navigation'

export default function SliderProduct({}: SliderProduct) {
    const { slug } = useParams()
    const largeScreen = useLargeScreen()

    const { data: product } = useQuery({
        queryKey: ['product-id-slug', slug[0], slug[1]],
        queryFn: async () => await productSlugId(slug[0], slug[1]),
    })

    const galleries = product?.result?.product?.galleries

    const previewCountImage = 4

    const [slide, setSlide] = useState(0)

    return (
        <>
            <div className="flex items-start gap-5">
                {/* image pagination : show on desktop  */}
                <div className="relative hidden w-32 flex-col gap-5 lg:flex">
                    {galleries?.map(
                        ({ file }, index) =>
                            index < previewCountImage && (
                                <button
                                    type="button"
                                    key={`product-mini-slide-${index}`}
                                    className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                                    onClick={() => {
                                        setSlide(index)
                                    }}
                                >
                                    <Image
                                        src={file.link ?? 'https://example.com'}
                                        alt=""
                                        width={200}
                                        height={200}
                                        className="h-full w-full"
                                    />
                                </button>
                            )
                    )}

                    {galleries?.length > previewCountImage && (
                        <ButtonModal
                            activeModal="product-gallery"
                            className="absolute bottom-0 z-10 flex aspect-square w-32 items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white"
                        >
                            +{galleries?.length - 4}
                        </ButtonModal>
                    )}
                </div>

                {/* SLIDE IMAGE */}
                <div className="relative aspect-square w-[37.8125rem] overflow-hidden rounded-2xl">
                    <Image
                        src={
                            galleries
                                ? galleries[slide]?.file.link
                                : 'https://example.com'
                        }
                        alt=""
                        width={605}
                        height={605}
                        className="h-full w-full"
                    />

                    {/* change model button */}
                    <button
                        type="button"
                        className="absolute start-5 top-5 z-10 flex rounded-lg bg-white px-2.5 py-1.5 text-black shadow"
                    >
                        <ProfileAdd
                            size={largeScreen ? 24 : 16}
                            variant="Bold"
                        />
                        <span className="text-xs font-semibold lg:text-xl">
                            Change Model
                        </span>
                    </button>

                    {/* 3D button */}
                    <button
                        type="button"
                        className="absolute end-5 top-5 z-10 flex aspect-square w-12 items-center justify-center rounded-full bg-white text-black shadow"
                    >
                        <I3DCubeScan size="24" variant="Outline" />
                    </button>

                    {/* bullet : show on mobile  */}
                    <div className="absolute bottom-5 start-5 z-10 flex gap-1 lg:hidden">
                        {galleries?.map((item, index) => (
                            <button
                                key={`product-bullet-${index}`}
                                type="button"
                                className={`h-2 ${index == slide ? 'w-6 bg-white' : 'w-2 bg-[#838383]'} rounded-full duration-300`}
                                onClick={() => setSlide(index)}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>

            <Modal
                modalName="product-gallery"
                closeBack
                className="lg:max-w-2xl"
                component={<ModalProductGallery galleries={galleries} />}
            />
        </>
    )
}
