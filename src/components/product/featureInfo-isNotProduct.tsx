import React from 'react'
import { Notification } from 'iconsax-react'

export default function FeatureInfoIsNotProduct() {
    return (
        <>
            <div className="w-[26.875rem]">
                <div className="relative mb-10 mt-5 flex justify-center border-t border-[#575757]">
                    <div className="absolute -translate-y-1/2 bg-[#F0F7FE] px-2 text-center text-2xl font-bold text-[#575757]">
                        Unavailable
                    </div>
                </div>

                <p className="text-base text-black">
                    This product is currently not available, but you can ring
                    the bell and we will notify you as soon as it is available.
                </p>
            </div>

            <button
                type="button"
                className="flex h-12 w-60 items-center justify-center gap-2 rounded-xl bg-[#3570DB] text-lg font-semibold text-white"
            >
                <Notification size="24" />
                Let me know
            </button>
        </>
    )
}
