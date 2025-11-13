'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft2, ArrowRight2, Maximize4 } from 'iconsax-react'

import { cn } from '@/lib/utils'
import { Galleries } from '@/components/product/type'
import ShowAllDialog from './ShowAllDialog'

interface ProductGalleryProps {
    galleries: Galleries[]
}

export default function ProductGallery({ galleries }: ProductGalleryProps) {
    const mainImageRef = useRef<HTMLDivElement>(null)

    const [selectedIndex, setSelectedIndex] = useState<number>(0)
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const selectedGallery = galleries[selectedIndex]
    const thumbnailLimit = 3
    const extraCount = galleries.length - thumbnailLimit
    const shownImageCount = extraCount > 0 ? thumbnailLimit : galleries.length

    const handleFullscreen = () => {
        if (!document.fullscreenElement && mainImageRef.current) {
            mainImageRef.current.requestFullscreen().catch((err) => {
                console.error('Error attempting to enable fullscreen', err)
            })
        } else if (document.fullscreenElement) {
            document.exitFullscreen()
        }
    }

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

            <div
                ref={mainImageRef}
                className="relative h-[600px] w-full overflow-hidden rounded-[20px] bg-[#F2F2F2]"
            >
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
                    onClick={handleFullscreen}
                    className="absolute left-3 top-3 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm"
                >
                    <Maximize4 size="20" />
                </button>
            </div>

            <ShowAllDialog
                open={isDialogOpen}
                galleries={galleries.map((item) => item.file)}
                onOpenChange={setIsDialogOpen}
            />
        </div>
    )
}
