'use client'
import Modal2 from '@/components/modals/modal2'
import useProductData from '@/queries/product/useProductData'
import { useState } from 'react'
import Image from '../../image'
import NextImage from 'next/image'
import ModalProductGallery from '../../modals/product-gallery'
import { Galleries } from '@/components/product/type'
import { cn } from '@/lib/utils'
import ProductMainImage from './ProductMainImage'

interface SliderProductProps {
    galleries?: Galleries[]
    className?: string
}
export default function SliderProduct({
    galleries = [],
    className,
}: SliderProductProps) {
    const previewCountImage = 4
    const { suggestedInstance, product } = useProductData()
    const galleriesPic =
        suggestedInstance?.gallery ??
        suggestedInstance?.template?.gallery ??
        product?.galleries ??
        galleries

    return (
        <div className={cn('flex flex-col items-start gap-0', className)}>
            <ProductMainImage slides={galleriesPic} />
            <div className="flex w-full flex-row gap-5 overflow-auto">
                {galleriesPic?.map(
                    ({ file }, index) =>
                        index < previewCountImage && (
                            <Modal2
                                key={file?.id}
                                trigger={
                                    <button
                                        type="button"
                                        key={`product-mini-slide-${index}`}
                                        className="aspect-square w-20 overflow-hidden rounded-2xl border"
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
                                        gallery={galleriesPic}
                                        defaultIndex={index}
                                    />
                                }
                                modalName=""
                                className="!p-0 lg:h-auto lg:max-w-xl"
                            />
                        )
                )}

                {(galleriesPic?.length ?? 0) > previewCountImage && (
                    <Modal2
                        trigger={
                            <button className="w-32 items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white">
                                +{(galleriesPic?.length ?? 0) - 4}
                            </button>
                        }
                        component={
                            <ModalProductGallery
                                defaultIndex={3}
                                gallery={galleriesPic}
                            />
                        }
                        modalName=""
                        className="!p-0 lg:h-auto lg:max-w-xl"
                    />
                )}
            </div>
        </div>
    )
}
