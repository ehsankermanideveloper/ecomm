'use client'
import { cn } from '@/lib/utils'
import { Copy, Share } from 'iconsax-react'
import Link from 'next/link'
import React, { useRef, useState } from 'react'
import { useOnClickOutside } from 'usehooks-ts'
import ContainerModal from '../container__modal'

const dataSocials = [
    {
        image: '/images/icons/telegram.png',
        link: '',
    },
    {
        image: '/images/icons/instagram.png',
        link: '',
    },
    {
        image: '/images/icons/whatsup.png',
        link: '',
    },
    {
        image: '/images/icons/x.png',
        link: '',
    },
    {
        image: '/images/icons/facebook.png',
        link: '',
    },
]

type Props = {
    className?: string
}
export default function ShareButton({ className }: Props) {
    const [status, setStatus] = useState(false)

    const ref = useRef(null)

    const handleClose = () => {
        setStatus(false)
    }

    const handle = () => {
        setStatus(true)
    }

    useOnClickOutside(ref, handleClose)
    return (
        <>
            <button
                type="button"
                className={cn(
                    'absolute end-2 top-2 z-10 flex aspect-square w-9 items-center justify-center rounded-full bg-white lg:w-12',
                    className
                )}
                style={{
                    boxShadow: '0px 4px 24px 0px #0000001A',
                }}
                onClick={handle}
            >
                <Share className="aspect-square w-5 text-black lg:w-6" />
            </button>

            <ContainerModal
                status={status}
                setStatus={setStatus}
                title={
                    <p className="flex items-center gap-1.5 text-lg font-bold text-black">
                        Share
                    </p>
                }
            >
                <div className="flex flex-col gap-3 border-b border-[#DDDDDD] px-4 py-4">
                    <span className="text-black">
                        Share this product with your friends!
                    </span>
                    <div className="flex gap-2.5">
                        {dataSocials.map((social, index) => (
                            <Link
                                href={social.link}
                                key={`social-icon-${index}`}
                            >
                                <img
                                    src={social.image}
                                    alt=""
                                    className="aspect-square w-16"
                                />
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="grid gap-4 px-4 pb-2 pt-4">
                    <button className="flex items-center justify-center gap-2 rounded-xl border border-[#DDDDDD] py-2 text-base font-semibold text-[#344054]">
                        <Copy size={20} /> <span>Copy Link</span>
                    </button>
                </div>
            </ContainerModal>
        </>
    )
}
