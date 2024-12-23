'use client'
import Modal2 from '@/components/modals/modal2'
import useProductData from '@/queries/product/useProductData'
import { useState } from 'react'
import Image from '../../image'
import ModalProductGallery from '../../modals/product-gallery'

export default function SliderProduct() {
    const { product } = useProductData()

    const previewCountImage = 4

    const galleries = product?.galleries

    const [slide, setSlide] = useState(0)

    return (
        <>
            <div className="flex items-start gap-5">
                {/* image pagination : show on desktop  */}
                <div className="relative hidden w-32 flex-col gap-5 lg:flex">
                    {galleries?.map(
                        ({ file }, index) =>
                            index < previewCountImage && (
                                <Modal2
                                    trigger={
                                        <button
                                            type="button"
                                            key={`product-mini-slide-${index}`}
                                            className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                                            onClick={() => {
                                                // setSlide(index)
                                            }}
                                        >
                                            <Image
                                                src={
                                                    file.link ??
                                                    'https://example.com'
                                                }
                                                alt=""
                                                width={200}
                                                height={200}
                                                className="h-full w-full"
                                            />
                                        </button>
                                    }
                                    component={
                                        <ModalProductGallery
                                            defaultIndex={index}
                                        />
                                    }
                                    modalName=""
                                    className="!p-0 lg:h-auto lg:max-w-xl"
                                />
                            )
                    )}

                    {galleries?.length &&
                        galleries?.length > previewCountImage && (
                            <Modal2
                                trigger={
                                    <button className="absolute bottom-0 z-10 flex aspect-square w-32 items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white">
                                        +{galleries?.length - 4}
                                    </button>
                                }
                                component={
                                    <ModalProductGallery defaultIndex={3} />
                                }
                                modalName=""
                                className="!p-0 lg:h-auto lg:max-w-xl"
                            />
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
        </>
    )
}
