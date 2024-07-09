import React from 'react'
import Price from './price'
import Link from 'next/link'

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

            <button
                type="button"
                className="flex h-12 w-60 items-center justify-center rounded-xl bg-[#3570DB] text-lg font-semibold text-white"
            >
                Add to cart
            </button>
        </>
    )
}
