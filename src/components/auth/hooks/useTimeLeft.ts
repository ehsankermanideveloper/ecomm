import { useEffect, useState } from 'react'

export default function useTimeLeft({ codeTime }: { codeTime: string | null }) {
    const [timeLeft, setTimeLeft] = useState<number>(120)
    const [time, setTime] = useState<number>(0)

    useEffect(() => {
        setTime(() => {
            const currentTime = Math.floor(Date.now())
            const codeTimestamp = parseInt(codeTime ?? '0', 10)

            const differenceInMilliseconds =
                (codeTimestamp - currentTime) / 1000
            const differenceInSeconds = Math.floor(differenceInMilliseconds)

            return differenceInSeconds > 0 ? differenceInSeconds : 0
        })
    }, [codeTime])

    useEffect(() => {
        const timerId = setInterval(() => {
            setTimeLeft(() => {
                const currentTime = Math.floor(Date.now())
                const codeTimestamp = parseInt(codeTime ?? '0', 10)

                const differenceInMilliseconds =
                    (codeTimestamp - currentTime) / 1000
                const differenceInSeconds = Math.floor(differenceInMilliseconds)

                return differenceInSeconds > 0 ? differenceInSeconds : 0
            })
        }, 1000)
        return () => clearInterval(timerId)
    }, [])

    return { time, timeLeft }
}
