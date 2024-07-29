import { useEffect, useState } from 'react'

export default function useBase64Data(link: string) {
    const [data, setData] = useState('')

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(link)
                const data = await response.text()

                setData(data)
            } catch (error) {
                console.error('Error fetching the image:', error)
            }
        }

        fetchData()
    }, [link])

    return data
}
