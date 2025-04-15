import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { FC } from 'react'

interface PrivacyPoliceProps {
    className?: string
}

const PrivacyPolice: FC<PrivacyPoliceProps> = ({ className }) => {
    return (
        <div className={cn('flex flex-col', className)}>
            <span className="text-sm font-bold text-[#1a1a1a] lg:text-base">
                Privacy Police & Terms and Conditions
            </span>
            <p className="flex flex-row items-start gap-2">
                <Checkbox className="mt-1.5" />
                <span className="flex flex-row flex-wrap gap-1 text-base font-normal text-[#949494] lg:text-lg">
                    By Placing an order, i agree with the terms of
                    <strong className="text-[#515151]">Privacy Police</strong>
                    and
                    <strong className="text-[#515151]">
                        Terms and Conditions
                    </strong>
                </span>
            </p>
        </div>
    )
}
export default PrivacyPolice
