'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft2, ArrowRight2, Maximize4 } from 'iconsax-react'

import { cn } from '@/lib/utils'
import { Galleries } from '@/components/product/type'

interface ProductGalleryProps {
    galleries: Galleries[]
}

export default function ProductGallery({ galleries }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)

    const selectedGallery = galleries[selectedIndex]
    const thumbnailLimit = 3
    const extraCount = galleries.length - thumbnailLimit
    const shownImageCount = extraCount > 0 ? thumbnailLimit : galleries.length

    const nextImage = () =>
        setSelectedIndex((prev) => (prev + 1) % shownImageCount)

    const prevImage = () =>
        setSelectedIndex((prev) =>
            prev === 0 ? shownImageCount - 1 : prev - 1
        )

    return (
        <div className="flex gap-4">
            <div className="flex flex-col gap-4">
                {galleries.slice(0, thumbnailLimit).map((gallery, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedIndex(idx)}
                        className={cn(
                            'relative h-[138px] w-[138px] overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2] hover:shadow-sm',
                            {
                                'border-primary-500': selectedIndex === idx,
                            }
                        )}
                    >
                        <Image
                            src={gallery.file.link}
                            alt={`Thumbnail ${idx}`}
                            fill
                            className="object-cover"
                        />
                    </button>
                ))}

                {extraCount > 0 && (
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="group relative flex h-[138px] w-[138px] items-center justify-center overflow-hidden rounded-2xl text-lg"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${galleries[thumbnailLimit].file.link})`,
                            }}
                        />

                        <div className="absolute inset-0 bg-black/50" />

                        <span className="relative z-10 text-3xl font-bold text-base-white">
                            {extraCount}+
                        </span>

                        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </button>
                )}
            </div>

            <div className="relative h-[600px] w-full overflow-hidden rounded-[20px] bg-[#F2F2F2]">
                <Image
                    key={selectedGallery.id}
                    src={selectedGallery.file.link}
                    alt="Product main"
                    fill
                    className="object-contain transition-all duration-300"
                />

                {galleries.length > 1 && (
                    <>
                        <button
                            onClick={nextImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm"
                        >
                            <ArrowLeft2 size="20" />
                        </button>

                        <button
                            onClick={prevImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm"
                        >
                            <ArrowRight2 size="20" />
                        </button>
                    </>
                )}

                <button
                    onClick={() => setIsFullscreen(true)}
                    className="absolute left-3 top-3 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm"
                >
                    <Maximize4 size="20" />
                </button>
            </div>

            {/* Dialog for all images */}
            {/* <Dialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                className="relative z-50"
            >
                <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-4xl rounded-xl bg-white p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">
                                All Images
                            </h2>
                            <button
                                onClick={() => setIsDialogOpen(false)}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setSelectedIndex(idx)
                                        setIsDialogOpen(false)
                                    }}
                                    className="relative aspect-square w-full overflow-hidden rounded-lg"
                                >
                                    <Image
                                        src={img}
                                        alt={`Dialog image ${idx}`}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </Dialog.Panel>
                </div>
            </Dialog> */}

            {/* Fullscreen View */}
            {/* <Dialog
                open={isFullscreen}
                onClose={() => setIsFullscreen(false)}
                className="relative z-[60]"
            >
                <div className="fixed inset-0 flex items-center justify-center bg-black/90">
                    <button
                        onClick={() => setIsFullscreen(false)}
                        className="absolute right-4 top-4 p-2 text-white/80 hover:text-white"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 hover:bg-white/30"
                    >
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </button>

                    <div className="relative h-[90vh] w-[90vw]">
                        <Image
                            src={selectedImage}
                            alt="Fullscreen"
                            fill
                            className="object-contain"
                        />
                    </div>

                    <button
                        onClick={nextImage}
                        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 hover:bg-white/30"
                    >
                        <ChevronRight className="h-8 w-8 text-white" />
                    </button>
                </div>
            </Dialog> */}
        </div>
    )
}
