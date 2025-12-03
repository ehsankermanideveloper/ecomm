import { Box, Clock, Moneys } from 'iconsax-react'
import { PiHourglassSimpleHighDuotone } from 'react-icons/pi'

export default function Services() {
    return (
        <ul className="mt-6 grid grid-cols-4 items-center justify-between gap-6 md:mt-0">
            <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                    <Box size={32} />
                </div>
                <span className="text-sm text-grayscale-800">ارسال رایگان</span>
            </li>
            <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                    <Clock size={32} />
                </div>
                <span className="text-sm text-grayscale-800">
                    تحویل فوری در هرات
                </span>
            </li>
            <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                    <Moneys size={32} />
                </div>
                <span className="text-sm text-grayscale-800">
                    پرداخت در محل
                </span>
            </li>
            <li className="col-span-2 flex flex-col items-center gap-3 px-4 md:col-span-1">
                <div className="flex items-center justify-center rounded-full border-[3px] border-primary-50 bg-primary-100 p-2 text-primary-600">
                    <PiHourglassSimpleHighDuotone size={32} />
                </div>
                <span className="text-sm text-grayscale-800">
                    فروش ۲۴ ساعته
                </span>
            </li>
        </ul>
    )
}
