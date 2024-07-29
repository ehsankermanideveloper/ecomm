import React from 'react'
import { Notification } from 'iconsax-react'

export default function FeatureInfoIsNotProduct() {
    return (
        <>
            <div className="w-[26.875rem]">
                <div className="border-border-dark2 relative mb-10 mt-5 flex justify-center border-t">
                    <div className="text-font-dark3 bg-bg-3 absolute -translate-y-1/2 px-2 text-center text-2xl font-bold">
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
                className="flex h-12 w-60 items-center justify-center gap-2 rounded-xl bg-primary text-lg font-semibold text-white"
            >
                <Notification size="24" />
                Let me know
            </button>
        </>
    )
}
