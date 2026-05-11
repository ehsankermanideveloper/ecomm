import { FC, useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowLeft2, ArrowRight2, Add } from 'iconsax-react'

import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Galleries } from '@/components/product/type'
import { cn } from '@/lib/utils'
import useProductData, { GetProductBySlugResult } from '@/queries/product/useProductData'

interface IProps {
    open: boolean
    galleries: Galleries['file'][]
    onOpenChange: (open: boolean) => void
     productSSR: GetProductBySlugResult
}

const ShowAllDialog: FC<IProps> = ({ open, galleries,productSSR, onOpenChange }) => {
    const product = productSSR?.product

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
            <DialogContent
                className="h-screen w-screen max-w-none overflow-y-auto px-16 py-4"
                showCloseButton={false}
            >
                <Tabs defaultValue="gallery" className="h-full">
                    <div className="flex items-center">
                        <button
                            onClick={() => onOpenChange(false)}
                            className="rounded-[8px] border border-grayscale-300 bg-base-white p-3 text-grayscale-950 shadow-sm"
                        >
                            <Add size="24" className="rotate-45" />
                        </button>

                        <TabsList className="me-6">
                            <TabsTrigger value="gallery">
                                گالری محصول
                            </TabsTrigger>
                            <TabsTrigger disabled value="video">
                                ویدئوی معرفی
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent
                        value="gallery"
                        className="h-full overflow-y-auto pt-5"
                    >
                        <div className="flex flex-col items-center gap-6">
                            <div className="relative aspect-square w-full max-w-[600px] rounded-[20px] bg-[#F2F2F2]">
                                 <Image
                   loading="lazy"
                                    key={selectedGallery?.id}
                                    src={selectedGallery?.link}
                                    alt={
                                        selectedGallery?.altText ||
                                        `${product?.name}  کد${product?.code}` ||
                                        ''
                                    }
                                    fill
                                    className="object-contain transition-all duration-300"
                                />

                                {galleries.length > 1 && (
                                    <>
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm"
                                        >
                                            <ArrowLeft2 size="20" />
                                        </button>

                                        <button
                                            onClick={nextImage}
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
                                            onClick={() =>
                                                setSelectedIndex(idx)
                                            }
                                            className={cn(
                                                'group relative flex h-[104px] w-[104px] flex-shrink-0 snap-start items-center justify-center overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2]',
                                                {
                                                    'border-primary-500':
                                                        selectedIndex === idx,
                                                }
                                            )}
                                        >
                                             <Image
                   loading="lazy"
                                                src={gallery.link}
                                                alt={
                                                    gallery.altText ||
                                                    `${product?.name}  کد${product?.code}` ||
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
                    </TabsContent>

                    <TabsContent
                        value="video"
                        className="h-full pt-5"
                    ></TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}

export default ShowAllDialog
