import { FC, useRef, useState, MouseEvent, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Galleries } from '@/components/product/type'
import { ArrowLeft2, ArrowRight2, Maximize4 } from 'iconsax-react'
import ShowAllDialog from './ShowAllDialog'

interface IProps {
    galleries: Galleries[]
}

const GalleryDesktop: FC<IProps> = ({ galleries }) => {
    const mainImageRef = useRef<HTMLDivElement>(null)
    const [selectedIndex, setSelectedIndex] = useState<number>(0)
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const [showMagnifier, setShowMagnifier] = useState(false)
    const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })

    const [isFullscreen, setIsFullscreen] = useState(false)

    const selectedGallery = galleries[selectedIndex]
    const thumbnailLimit = 3
    const extraCount = galleries.length - thumbnailLimit
    const shownImageCount = extraCount > 0 ? thumbnailLimit : galleries.length

    const FLYOUT_SIZE = 600

    const ZOOM_LEVEL = 2.5

    const LENS_SIZE = FLYOUT_SIZE / ZOOM_LEVEL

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

    const handleMouseEnter = () => {
        if (!isFullscreen) setShowMagnifier(true)
    }

    const handleMouseLeave = () => {
        setShowMagnifier(false)
    }

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!mainImageRef.current || isFullscreen) return

        const { left, top, width, height } =
            mainImageRef.current.getBoundingClientRect()

        const x = e.clientX - left
        const y = e.clientY - top

        let newX = x - LENS_SIZE / 2
        let newY = y - LENS_SIZE / 2

        if (newX < 0) newX = 0
        if (newX > width - LENS_SIZE) newX = width - LENS_SIZE
        if (newY < 0) newY = 0
        if (newY > height - LENS_SIZE) newY = height - LENS_SIZE

        setCursorPosition({ x: newX, y: newY })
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
                    </button>
                )}
            </div>

            <div className="relative h-[600px] w-full rounded-[20px] bg-[#F2F2F2]">
                <div
                    ref={mainImageRef}
                    className={cn(
                        'relative h-full w-full overflow-hidden rounded-[20px]',
                        // Only show crosshair if not fullscreen
                        !isFullscreen && 'cursor-crosshair'
                    )}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMouseMove={handleMouseMove}
                >
                    <Image
                        key={selectedGallery.id}
                        src={selectedGallery.file.link}
                        alt="Product main"
                        fill
                        className="object-contain transition-all duration-300"
                    />

                    {showMagnifier && !isFullscreen && (
                        <div
                            className="pointer-events-none absolute border border-primary-500/50 bg-base-white/20 shadow-sm backdrop-blur-[1px]"
                            style={{
                                left: `${cursorPosition.x}px`,
                                top: `${cursorPosition.y}px`,
                                width: `${LENS_SIZE}px`,
                                height: `${LENS_SIZE}px`,
                            }}
                        />
                    )}
                </div>

                {showMagnifier && !isFullscreen && (
                    <div
                        className="absolute top-0 z-50 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl ltr:left-[102%] rtl:left-auto rtl:right-[102%]"
                        style={{
                            width: `${FLYOUT_SIZE}px`,
                            height: `${FLYOUT_SIZE}px`,
                        }}
                    >
                        <div
                            className="h-full w-full bg-[#F2F2F2]"
                            style={{
                                backgroundImage: `url(${selectedGallery.file.link})`,
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: `${(mainImageRef.current?.offsetWidth || 0) * ZOOM_LEVEL}px ${(mainImageRef.current?.offsetHeight || 0) * ZOOM_LEVEL}px`,
                                backgroundPosition: `-${cursorPosition.x * ZOOM_LEVEL}px -${cursorPosition.y * ZOOM_LEVEL}px`,
                            }}
                        />
                    </div>
                )}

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
