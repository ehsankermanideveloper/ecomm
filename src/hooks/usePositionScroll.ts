import { useEffect, useState } from 'react'

export default function usePositionScroll(targetID: string) {
    const [isTargetID, setIsTargetID] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const target = document.getElementById(targetID)

            if (target) {
                const rect = target.getBoundingClientRect()

                if (rect.top >= 0 && rect.bottom <= window.innerHeight)
                    setIsTargetID(true)
                else setIsTargetID(false)
            }
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    return isTargetID
}
