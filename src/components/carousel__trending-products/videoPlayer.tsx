'use client'
import React, { useEffect, useRef, useState } from 'react'

const VideoPlayer = ({ src, poster, activeSlide }) => {
    const videoRef = useRef(null)
    const [play, setPlay] = useState(false)

    const handlePlay = () => {
        setPlay(true)
        videoRef.current.loop = true
        videoRef.current.play()
    }

    const handlePause = () => {
        setPlay(false)
        videoRef.current.pause()
    }

    useEffect(() => {
        if (activeSlide) handlePlay()
        else handlePause()
    }, [activeSlide])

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
                    <img src="/images/icons/video.svg" alt="video.svg" />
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
                className="cursor-pointer transition-none"
                muted
                playsInline
                controls={false}
            />
        </div>
    )
}

export default VideoPlayer
