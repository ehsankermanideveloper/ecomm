import { RefreshLeftSquare, Profile2User, ShieldTick } from 'iconsax-react'

export default function WarrantySection() {
    return (
        <section className="flex flex-col gap-6 text-base text-grayscale-950">
            <div className="flex items-start gap-2">
                <RefreshLeftSquare size="24" />
                قابل بازگشت و تعویض
            </div>

            <div className="flex items-start gap-2">
                <Profile2User size="24" />
                اعضای دارای وضعیت «پلاس» از ارسال رایگان آنلاین بهره‌مند
                می‌شوند.
            </div>

            <div className="flex items-start gap-2 font-semibold">
                <ShieldTick size="24" />
                بازگشت رایگان تا 10 روز
            </div>

            <hr className="border-gray-200 md:hidden" />
        </section>
    )
}
