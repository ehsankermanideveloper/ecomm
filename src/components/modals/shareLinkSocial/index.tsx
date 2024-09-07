import { Link } from '@/navigation'
import { Copy } from 'iconsax-react'
import React from 'react'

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

export default function ModalShareLinkSocial() {
    return (
        <>
            <div className="border-b border-[#ddd] px-4 py-2">
                <p className="flex items-center gap-1.5 text-lg font-bold text-black">
                    Share
                </p>
            </div>

            <div className="flex flex-col gap-3 border-b border-[#DDDDDD] px-4 py-4">
                <span className="text-black">
                    Share this product with your friends!
                </span>
                <div className="flex gap-2.5">
                    {dataSocials.map((social, index) => (
                        <Link href={social.link} key={`social-icon-${index}`}>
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
                    <Copy size="1.25rem" /> <span>Copy Link</span>
                </button>
            </div>
        </>
    )
}
