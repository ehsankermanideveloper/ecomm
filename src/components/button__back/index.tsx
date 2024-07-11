'use client'
import { ArrowLeft } from 'iconsax-react'
import { useRouter } from 'next/navigation'
import React from 'react'

type Props = {
    route?: string
}

export default function ButtonBack({ route }: Props) {
    const router = useRouter()
    const handleBack = () => {
        router.push(route ?? '/')
    }
    return (
        <button
            type="button"
            onClick={handleBack}
            style={{
                boxShadow: '0px 4px 24px 0px #0000001A',
            }}
            className="flex aspect-square w-12 items-center justify-center rounded-full"
        >
            <ArrowLeft size={24} />
        </button>
    )
}
