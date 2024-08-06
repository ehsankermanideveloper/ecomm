import React from 'react'
import ButtonModal from '../button__modal'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ButtonAddToCart({ className }: Props) {
    return (
        <ButtonModal
            activeModal="addToCart"
            className={cn(
                'flex h-12 w-60 items-center justify-center rounded-xl bg-[#3570DB] text-lg font-semibold text-white',
                className
            )}
            style={{ boxShadow: '0px 8px 40px 0px #10182833' }}
            aria-label="add to cart"
        >
            Add to cart
        </ButtonModal>
    )
}
