'use client'
import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from 'usehooks-ts'

const VideoPlayer: React.FC<{
    src: string
    poster?: string
    activeSlide: boolean
}> = ({ src, poster, activeSlide }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const [play, setPlay] = useState(false)

    const screen = useMediaQuery(`(min-width: 1024px)`)

    const handlePlay = () => {
        if (videoRef.current) {
            setPlay(true)
            videoRef.current.loop = true
            videoRef.current.play()
        }
    }

    const handlePause = () => {
        if (videoRef.current) {
            setPlay(false)
            videoRef.current.pause()
        }
    }

    useEffect(() => {
        if (activeSlide && !screen) handlePlay()
        else handlePause()
    }, [activeSlide, screen])

    return (
        <div
            onContextMenu={(e) => {
                e.preventDefault()
            }}
            className="relative aspect-[360/640] w-full"
            onMouseEnter={handlePlay}
            onMouseLeave={handlePause}
            onTouchStart={handlePlay}
            onTouchEnd={handlePause}
        >
            {!play && (
                <div className="pointer-events-none absolute inset-0 z-0 flex cursor-pointer items-center justify-center bg-black/50 text-white">
                    <img
                        src="/images/icons/video.svg"
                        alt="video.svg"
                        className="aspect-square w-14"
                    />
                </div>
            )}
            <video
                ref={videoRef}
                // poster={poster}
                src={src}
                width="360"
                // onWaiting={handlePause}
                // onPlaying={handlePlay}
                // onEnded={handlePause}
                // onCanPlay={() => setPlay(false)}
                className="w-full cursor-pointer transition-none"
                muted
                playsInline
                controls={false}
            />
        </div>
    )
}

export default VideoPlayer
