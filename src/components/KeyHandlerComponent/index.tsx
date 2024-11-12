import React, { useEffect, useRef } from 'react'

export type KeyHandlerComponent = {
    up?: () => void
    down?: () => void
    enter?: () => void
    esc?: () => void
}

const KeyHandlerComponent = ({ down, enter, esc, up }: KeyHandlerComponent) => {
    const intervalRef = useRef<any>(null)
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (intervalRef.current) return

            getAction(event.key)

            intervalRef.current = setInterval(() => {
                getAction(event.key)
            }, 200)
        }

        const handleKeyUp = () => {
            clearInterval(intervalRef.current)
            intervalRef.current = null
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
            clearInterval(intervalRef.current)
        }
    }, [up, down, enter, esc])

    const getAction = (key: string) => {
        switch (key) {
            case 'ArrowUp':
                up && up()
                break
            case 'ArrowDown':
                down && down()
                break
            case 'Enter':
                enter && enter()
                break
            case 'Escape':
                esc && esc()
                break
            default:
                return null
        }
    }

    return <div />
}

export default KeyHandlerComponent
