'use client'

import Image from 'next/image'
import { CloseCircle, ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { useEffect, useState } from 'react'

export interface LightboxProps {
    /**
     * آرایه‌ای از URL تصاویر برای نمایش
     */
    images: string[]
    /**
     * ایندکس تصویر فعلی (پیش‌فرض 0)
     */
    initialIndex?: number
    /**
     * وضعیت باز بودن
     */
    open: boolean
    /**
     * تابع بستن
     */
    onClose: () => void
    /**
     * نمایش شمارنده (پیش‌فرض true)
     */
    showCounter?: boolean
    /**
     * نمایش دکمه‌های ناوبری (پیش‌فرض true)
     */
    showNavigation?: boolean
    /**
     * بستن با کلیک روی پس‌زمینه (پیش‌فرض true)
     */
    closeOnBackdropClick?: boolean
    /**
     * کلاس‌های اضافی برای container
     */
    className?: string
}

export function Lightbox({
    images,
    initialIndex = 0,
    open,
    onClose,
    showCounter = true,
    showNavigation = true,
    closeOnBackdropClick = true,
    className = '',
}: LightboxProps) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex)

    // ریست ایندکس هنگام باز شدن با initialIndex جدید
    useEffect(() => {
        if (open) {
            setCurrentIndex(initialIndex)
        }
    }, [open, initialIndex])

    // مدیریت کلیدهای کیبورد
    useEffect(() => {
        if (!open) return

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose()
            } else if (e.key === 'ArrowLeft' && images.length > 1) {
                setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
            } else if (e.key === 'ArrowRight' && images.length > 1) {
                setCurrentIndex((prev) => (prev + 1) % images.length)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [open, images.length, onClose])

    if (!open || images.length === 0) return null

    const handleBackdropClick = () => {
        if (closeOnBackdropClick) {
            onClose()
        }
    }

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation()
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    }

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation()
        setCurrentIndex((prev) => (prev + 1) % images.length)
    }

    const hasMultipleImages = images.length > 1

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/90 ${className}`}
            onClick={handleBackdropClick}
        >
            {/* دکمه بستن */}
            <button
                className="absolute right-4 top-4 z-10 text-white transition-opacity hover:opacity-80"
                onClick={onClose}
                aria-label="Close lightbox"
            >
                <CloseCircle size={32} variant="Bold" />
            </button>

            {/* دکمه‌های ناوبری */}
            {showNavigation && hasMultipleImages && (
                <>
                    <button
                        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
                        onClick={handlePrev}
                        aria-label="Previous image"
                    >
                        <ArrowLeft2 size={24} />
                    </button>
                    <button
                        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
                        onClick={handleNext}
                        aria-label="Next image"
                    >
                        <ArrowRight2 size={24} />
                    </button>
                </>
            )}

            {/* تصویر */}
            <div className="relative flex h-full w-full items-center justify-center p-4">
                 <Image
                   loading="lazy"
                    src={images[currentIndex]}
                    alt={`Image ${currentIndex + 1}`}
                    fill
                    className="object-contain"
                    onClick={(e) => e.stopPropagation()}
                    priority
                />
            </div>

            {/* شمارنده */}
            {showCounter && hasMultipleImages && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
                    {currentIndex + 1} / {images.length}
                </div>
            )}
        </div>
    )
}

