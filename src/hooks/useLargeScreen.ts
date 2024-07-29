'use client'
import React, { useEffect, useState } from 'react'
import { useMediaQuery } from 'usehooks-ts'

export default function useLargeScreen() {
    const screen = useMediaQuery(`(min-width: 1024px)`)
    const [largeScreen, setLargeScreen] = useState(false)

    useEffect(() => {
        setLargeScreen(screen)
    }, [screen])
    return largeScreen
}
