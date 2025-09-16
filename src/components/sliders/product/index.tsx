'use client'
import Modal2 from '@/components/modals/modal2'
import useProductData from '@/queries/product/useProductData'
import { useState } from 'react'
import Image from '../../image'
import NextImage  from 'next/image'
import ModalProductGallery from '../../modals/product-gallery'

export default function SliderProduct() {
    const previewCountImage = 4
    const { suggestedInstance, product } = useProductData()
    const galleries = suggestedInstance?.template?.gallery ?? product?.galleries

    const [slide, setSlide] = useState(0)

    return (
        <>
            <div className="flex items-start gap-5 ">
                <div className="relative hidden w-32 flex-col gap-5 lg:flex">
                    {galleries?.map(
                        ({ file }, index) =>
                            index < previewCountImage && (
                                <Modal2
                                    key={file?.id}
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
                                                src={file.link ?? ''}
                                                priority={false}
                                                alt=""
                                                h_={500}
                                                w_={500}
                                                width={200}
                                                height={200}
                                                quality={100}
                                                className="h-full w-full"
                                            />
                                        </button>
                                    }
                                    component={
                                        <ModalProductGallery
                                            gallery={galleries}
                                            defaultIndex={index}
                                        />
                                    }
                                    modalName=""
                                    className="!p-0 lg:h-auto lg:max-w-xl"
                                />
                            )
                    )}

                    {(galleries?.length ?? 0) > previewCountImage && (
                        <Modal2
                            trigger={
                                <button className="absolute bottom-0 z-10 flex aspect-square w-32 items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white">
                                    +{(galleries?.length ?? 0) - 4}
                                </button>
                            }
                            component={
                                <ModalProductGallery
                                    defaultIndex={3}
                                    gallery={galleries}
                                />
                            }
                            modalName=""
                            className="!p-0 lg:h-auto lg:max-w-xl"
                        />
                    )}
                </div>

                <div className="relative aspect-square w-[37.8125rem] overflow-hidden rounded-2xl ">
                
                    <NextImage
                        src={galleries ? galleries[slide]?.file.link : ''}
                        priority={false}
                        alt=""                        
                        width={1000}
                        height={1000}
                        quality={100}
                        className="h-full w-full max-h-[500px] max-w-[500px] my-auto mx-auto"
                    />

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
