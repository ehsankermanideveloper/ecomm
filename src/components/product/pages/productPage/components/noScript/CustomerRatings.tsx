import { Button } from '@/components/ui/button'

export default function CustomerRatings() {
    return (
        <section className="flex flex-col gap-4 md:gap-8">
            <h2 className="text-lg font-bold text-grayscale-950 lg:text-2xl lg:leading-tight">
                امتیاز و نظرات مشتریان
            </h2>

            <div className="flex items-start">
                <div className="flex w-full flex-col items-start gap-4 lg:w-auto">
                    <p className="text-base font-normal text-grayscale-950">
                        تجربه‌ات ارزشمند است! اولین نفری باش که نظرش رو ثبت
                        می‌کنه.
                    </p>
                    <Button type="button">نوشتن نظر</Button>
                </div>
            </div>
        </section>
    )
}
