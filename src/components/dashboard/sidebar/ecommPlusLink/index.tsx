import { Link } from '@/navigation'
import { EmptyWallet } from 'iconsax-react'
import React from 'react'

export default function EcommPlusLink() {
    return (
        <Link
            // @ts-expect-error
            href={'/dashboard?#'}
            className="flex h-14 items-center gap-3 rounded-xl bg-gradient-to-r from-[#417FE6] to-[#99B5F3] px-4 text-white"
        >
            <EmptyWallet variant="Bold" />
            <span>Chaharsough Wallet</span>
            <span className="ms-auto">$0.00</span>
        </Link>
    )
}
