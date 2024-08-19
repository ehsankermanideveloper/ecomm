import ProgressBar from '@/components/progress/bar'
import { TruckFast } from 'iconsax-react'
import React from 'react'

export default function CardOrderShipping() {
    return (
        <div className="mt-5 flex items-end justify-between">
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1 font-bold text-[#252525]">
                    <TruckFast size={24} variant="Outline" />
                    <span>Shipping: </span>
                    <span className="font-semibold text-[#FF334C]">
                        Normal Shipping
                    </span>
                </div>

                <div className="text-[#888888]">
                    Deliver in:
                    <span className="ms-1 text-[#252525]">
                        Wednesday - 9 / May / 2024
                    </span>
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <div className="flex items-center text-xs font-semibold">
                    <span className="text-[#3570DB]">Leaving center</span>
                    <span className="ms-auto text-[#888]">Next Step: </span>
                    <span className="ms-1 text-[#070707]">
                        received by customer
                    </span>
                </div>
                <ProgressBar width={379} height={8} />
            </div>
        </div>
    )
}
