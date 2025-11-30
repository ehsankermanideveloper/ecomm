import { FC, useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'

import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Galleries } from '@/components/product/type'
import { cn } from '@/lib/utils'
import useProductData from '@/queries/product/useProductData'

interface IProps {
    open: boolean
    galleries: Galleries['file'][]
    onOpenChange: (open: boolean) => void
}

const ShowAllDialog: FC<IProps> = ({ open, galleries, onOpenChange }) => {
    const { product } = useProductData()

    const scrollRef = useRef<HTMLDivElement | null>(null)

    const [selectedIndex, setSelectedIndex] = useState<number>(0)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    const selectedGallery = galleries[selectedIndex]
    const shownImageCount = galleries.length

    const nextImage = () =>
        setSelectedIndex((prev) => (prev + 1) % shownImageCount)

    const prevImage = () =>
        setSelectedIndex((prev) =>
            prev === 0 ? shownImageCount - 1 : prev - 1
        )

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' })
    }
    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' })
    }

    const updateScrollButtons = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
            setCanScrollLeft(scrollLeft > 0)
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth)
        }
    }

    useEffect(() => {
        updateScrollButtons()
        const handleResize = () => updateScrollButtons()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [open])

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="fixed inset-0 h-screen w-screen max-w-none translate-x-0 translate-y-0 px-16 py-10">
                <div className="flex h-full flex-col items-center gap-10 overflow-hidden">
                    <div className="relative aspect-square h-full max-w-[600px] flex-1 overflow-hidden rounded-[20px] bg-[#F2F2F2]">
                        <Image
                            key={selectedGallery.id}
                            src={selectedGallery.link}
                            alt={selectedGallery.altText || product?.name || ''}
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
                    </div>

                    <div className="relative w-full">
                        {canScrollLeft && (
                            <button
                                onClick={scrollLeft}
                                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-base-white p-2 text-grayscale-950 shadow-md"
                            >
                                <ArrowLeft2 size="20" />
                            </button>
                        )}

                        {canScrollRight && (
                            <button
                                onClick={scrollRight}
                                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-base-white p-2 text-grayscale-950 shadow-md"
                            >
                                <ArrowRight2 size="20" />
                            </button>
                        )}

                        <div
                            ref={scrollRef}
                            onScroll={updateScrollButtons}
                            className="scroll-0 flex w-full snap-x snap-mandatory items-center justify-center gap-4 overflow-x-auto scroll-smooth px-12"
                        >
                            {galleries.map((gallery, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedIndex(idx)}
                                    className={cn(
                                        'group relative flex h-[104px] w-[104px] flex-shrink-0 snap-start items-center justify-center overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2]',
                                        {
                                            'border-primary-500':
                                                selectedIndex === idx,
                                        }
                                    )}
                                >
                                    <Image
                                        src={gallery.link}
                                        alt={
                                            gallery.altText ||
                                            product?.name ||
                                            ''
                                        }
                                        fill
                                        className="object-cover"
                                    />
                                    {selectedIndex !== idx && (
                                        <div className="absolute inset-0 bg-black/20" />
                                    )}
                                    <div className="absolute inset-0 bg-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default ShowAllDialog
