'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

type Props = {
    mimeType: string
    link: string
    type: 'IMAGE' | 'VIDEO'
}

export default function Base64File({ mimeType, link, type }: Props) {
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
    }, [])

    return (
        <>
            {type === 'IMAGE' && (
                <>
                    <Image
                        src={`data:${mimeType};base64,${data}`}
                        alt=""
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </>
            )}

            {type === 'VIDEO' && (
                <>
                    <video src=""></video>
                </>
            )}
        </>
    )
}
