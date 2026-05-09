'use client'
import useBase64Data from '@/hooks/useBase64Data'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

type Props = {
    mimeType: string
    link: string
    type: 'IMAGE' | 'VIDEO'
}

export default function Base64File({ mimeType, link, type }: Props) {
    const data = useBase64Data(link)

    if (type == 'IMAGE')
        return (
             <Image
                   loading="lazy"
                src={`data:${mimeType};base64,${data}`}
                alt=""
                width={200}
                priority={false}
                height={200}
                className="h-full w-full"
            />
        )

    if (type == 'VIDEO')
        return <video src={`data:${mimeType};base64,${data}`}></video>
}
