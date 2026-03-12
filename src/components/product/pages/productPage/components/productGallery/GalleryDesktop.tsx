import { FC, useRef, useState, MouseEvent, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Galleries } from '@/components/product/type'
import { ArrowLeft2, ArrowRight2, Maximize4 } from 'iconsax-react'
import ShowAllDialog from './ShowAllDialog'
import useProductData from '@/queries/product/useProductData'

interface IProps {
    galleries: Galleries[]
}

interface VisualRect {
    width: number
    height: number
    left: number
    top: number
}

const GalleryDesktop: FC<IProps> = ({ galleries }) => {
    const { product } = useProductData()

    const mainImageRef = useRef<HTMLDivElement>(null)
    const [selectedIndex, setSelectedIndex] = useState<number>(0)
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const [naturalSize, setNaturalSize] = useState<{
        w: number
        h: number
    } | null>(null)

    const [showMagnifier, setShowMagnifier] = useState(false)
    const [magnifierState, setMagnifierState] = useState({
        x: 0,
        y: 0,
        bgSizeX: 0,
        bgSizeY: 0,
        bgPosX: 0,
        bgPosY: 0,
    })

    const [isMagnifierImageLoaded, setIsMagnifierImageLoaded] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)

    const selectedGallery = galleries[selectedIndex]
    const thumbnailLimit = 3
    const extraCount = galleries.length - thumbnailLimit
    const shownImageCount = extraCount > 0 ? thumbnailLimit : galleries.length

    const ZOOM_LEVEL = 1.5
    const LENS_SIZE = 300

    useEffect(() => {
        setNaturalSize(null)
        setShowMagnifier(false)
        setIsMagnifierImageLoaded(false)

        const imageSrc = galleries[selectedIndex]?.file.link
        if (imageSrc) {
            const img = new window.Image()
            img.src = imageSrc
            img.onload = () => {
                setIsMagnifierImageLoaded(true)
            }
        }
    }, [selectedIndex, galleries])

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement)
            if (document.fullscreenElement) {
                setShowMagnifier(false)
            }
        }

        document.addEventListener('fullscreenchange', handleFullscreenChange)
        return () => {
            document.removeEventListener(
                'fullscreenchange',
                handleFullscreenChange
            )
        }
    }, [])

    const handleMouseEnter = () => {}

    const handleMouseLeave = () => {
        setShowMagnifier(false)
    }

    const getVisualRect = (
        containerW: number,
        containerH: number,
        naturalW: number,
        naturalH: number
    ): VisualRect => {
        const containerRatio = containerW / containerH
        const imageRatio = naturalW / naturalH

        let width, height, left, top

        if (imageRatio > containerRatio) {
            width = containerW
            height = containerW / imageRatio
            left = 0
            top = (containerH - height) / 2
        } else {
            height = containerH
            width = containerH * imageRatio
            top = 0
            left = (containerW - width) / 2
        }

        return { width, height, left, top }
    }

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!mainImageRef.current || isFullscreen || !naturalSize) return

        const rect = mainImageRef.current.getBoundingClientRect()
        const cursorX = e.clientX - rect.left
        const cursorY = e.clientY - rect.top

        const visual = getVisualRect(
            rect.width,
            rect.height,
            naturalSize.w,
            naturalSize.h
        )

        if (
            cursorX < visual.left ||
            cursorX > visual.left + visual.width ||
            cursorY < visual.top ||
            cursorY > visual.top + visual.height
        ) {
            setShowMagnifier(false)
            return
        }

        setShowMagnifier(true)

        const lensLeft = cursorX - LENS_SIZE / 2
        const lensTop = cursorY - LENS_SIZE / 2

        const relX = cursorX - visual.left
        const relY = cursorY - visual.top

        const bgSizeX = visual.width * ZOOM_LEVEL
        const bgSizeY = visual.height * ZOOM_LEVEL

        const bgPosX = LENS_SIZE / 2 - relX * ZOOM_LEVEL
        const bgPosY = LENS_SIZE / 2 - relY * ZOOM_LEVEL

        setMagnifierState({
            x: lensLeft,
            y: lensTop,
            bgSizeX,
            bgSizeY,
            bgPosX,
            bgPosY,
        })
    }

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
        <div className="relative z-20 hidden gap-4 md:flex">
            <div className="flex flex-col gap-4">
                {galleries.slice(0, thumbnailLimit).map((gallery, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedIndex(idx)}
                        className={cn(
                            'relative h-[138px] w-[138px] overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2] hover:shadow-sm',
                            { 'border-primary-500': selectedIndex === idx }
                        )}
                    >
                        <span className="block h-full w-full">
                            <Image
                                src={gallery.file.link}
                                alt={
                                    gallery.file?.altText || product?.name || ''
                                }
                                fill
                                className="object-cover"
                            />
                        </span>
                    </button>
                ))}

                {extraCount > 0 && (
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="group relative flex h-[138px] w-[138px] items-center justify-center overflow-hidden rounded-2xl text-lg"
                    >
                        <span
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${galleries?.[thumbnailLimit]?.file?.link})`,
                            }}
                        />
                        <span className="absolute inset-0 bg-black/50" />
                        <span className="relative z-10 text-3xl font-bold text-base-white">
                            {extraCount}+
                        </span>
                    </button>
                )}
            </div>

            <div className="relative h-[600px] w-full rounded-[20px] bg-[#F2F2F2]">
                <div
                    ref={mainImageRef}
                    className={cn(
                        'relative h-full w-full overflow-hidden rounded-[20px]',
                        !isFullscreen && showMagnifier && isMagnifierImageLoaded
                            ? 'cursor-none'
                            : 'cursor-crosshair'
                    )}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMouseMove={handleMouseMove}
                >
                    <figure>
                        <Image
                            src={selectedGallery?.file?.link}
                            alt={
                                selectedGallery?.file?.altText ||
                                product?.name ||
                                ''
                            }
                            fill
                            className="object-contain transition-all duration-300"
                            onLoad={(e) => {
                                const img = e.currentTarget
                                setNaturalSize({
                                    w: img.naturalWidth,
                                    h: img.naturalHeight,
                                })
                            }}
                        />
                    </figure>

                    {showMagnifier &&
                        !isFullscreen &&
                        isMagnifierImageLoaded && (
                            <div
                                className="pointer-events-none absolute z-20 rounded-full border-2 border-white bg-white shadow-2xl"
                                style={{
                                    left: `${magnifierState.x}px`,
                                    top: `${magnifierState.y}px`,
                                    width: `${LENS_SIZE}px`,
                                    height: `${LENS_SIZE}px`,
                                    backgroundImage: `url(${selectedGallery.file.link})`,
                                    backgroundRepeat: 'no-repeat',
                                    backgroundSize: `${magnifierState.bgSizeX}px ${magnifierState.bgSizeY}px`,
                                    backgroundPosition: `${magnifierState.bgPosX}px ${magnifierState.bgPosY}px`,
                                }}
                            />
                        )}
                </div>

                {galleries.length > 1 && (
                    <>
                        <button
                            onClick={nextImage}
                            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm hover:bg-gray-50"
                        >
                            <ArrowLeft2 size="20" />
                        </button>

                        <button
                            onClick={prevImage}
                            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm hover:bg-gray-50"
                        >
                            <ArrowRight2 size="20" />
                        </button>
                    </>
                )}

                <button
                    onClick={handleFullscreen}
                    className="absolute left-3 top-3 z-10 rounded-full bg-base-white p-3 text-grayscale-950 shadow-sm hover:bg-gray-50"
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

export default GalleryDesktop
