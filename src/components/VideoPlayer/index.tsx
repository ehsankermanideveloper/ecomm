'use client'
import React, { useEffect, useRef, useState } from 'react'

const VideoPlayer = ({ src, poster, activeSlide }) => {
    const videoRef = useRef(null)
    const [play, setPlay] = useState(false)

    const handleMouseEnter = () => {
        setPlay(true)
        videoRef.current.play()
    }

    const handleMouseLeave = () => {
        setPlay(false)
        videoRef.current.pause()
    }

    const handleWaiting = () => {
        setPlay(true)
    }

    const handlePlaying = () => {
        setPlay(true)
    }

    useEffect(() => {
        if (activeSlide) {
            videoRef.current.play()
            setPlay(true)
        } else {
            videoRef.current.pause()
            setPlay(false)
        }
    }, [activeSlide])

    return (
        <div
            onContextMenu={(e) => {
                e.preventDefault()
            }}
            className="relative w-full"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleMouseEnter}
            onTouchEnd={handleMouseLeave}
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
                onWaiting={handleWaiting}
                onPlaying={handlePlaying}
                onCanPlay={() => setPlay(false)}
                className="cursor-pointer"
                muted
            />
        </div>
    )
}

export default VideoPlayer
