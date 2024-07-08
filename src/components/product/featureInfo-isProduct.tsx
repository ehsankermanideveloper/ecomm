'use client'
import React, { useRef, useState } from 'react'
import Price from './price'
import Link from 'next/link'
import { TickCircle } from 'iconsax-react'
import { useOnClickOutside } from 'usehooks-ts'
import ButtonAddToCart from '../button__addToCart'

export default function FeatureInfoIsProduct() {
    return (
        <>
            <div className="w-[26.875rem]">
                <Price price={'40.00'} discount={10} currency="$" />

                <div className="mt-2 font-bold text-black">
                    As low as $27/mo <span className="font-normal">with</span>{' '}
                    e-comme+{' '}
                    <Link
                        href={'#'}
                        className="ms-3 text-black underline underline-offset-4"
                    >
                        Learn how
                    </Link>
                </div>
                <p className="text-base text-black">
                    Price when purchased Online !
                </p>
            </div>

            <ButtonAddToCart />
        </>
    )
}
