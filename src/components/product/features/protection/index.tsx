import React from 'react'
import { Link } from '@/navigation'
import Shield from '@/components/icons/shield'

const dataPlan = [
    { year: 2, price: '95', currency: '$' },
    { year: 3, price: '129', currency: '$' },
]

export default function FeatureProtection() {
    return (
        <div className="flex gap-2 rounded-2xl border-b-4 border-white bg-white p-4 shadow-lg-light lg:m-6">
            <div>
                <Shield size="2rem" />
            </div>

            <div className="flex flex-col gap-3 lg:gap-6">
                <div className="flex items-center text-black lg:text-lg">
                    <p className="font-bold">Add Protection plan</p>

                    <Link
                        // @ts-expect-error
                        href={''}
                        className="ms-3 font-normal underline underline-offset-2"
                    >
                        {` What's Covered`}
                    </Link>
                </div>

                <p className="text-xs font-normal text-black lg:text-base">
                    (Only one option can be selected at the same time)
                </p>

                {dataPlan.map((item, index) => (
                    <label
                        key={`select-plan-${index}`}
                        className="flex items-center gap-2.5 text-xs font-medium"
                    >
                        <input
                            type="radio"
                            className="focus:accent-primary-600"
                            name="protection-plan"
                        />{' '}
                        <span>
                            {item.year}-Years Plan-{item.currency}
                            {item.price}
                        </span>
                    </label>
                ))}
                <label className="flex items-center gap-2.5 text-xs font-medium">
                    <input
                        type="radio"
                        className="focus:accent-primary-600"
                        name="protection-plan"
                    />{' '}
                    <span>I do not need a warranty</span>
                </label>
            </div>
        </div>
    )
}
