import { Button } from '@/components/ui/button'
import PopoverCustom from '@/components/popover'
import { PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { More } from 'iconsax-react'

type SupportActionsProps = {
    onContactSupport: () => void
}

export default function SupportActions({
    onContactSupport,
}: SupportActionsProps) {
    return (
        <div className="flex items-center gap-2">
            <Button
                variant="secondary"
                className="w-full font-semibold"
                onClick={onContactSupport}
            >
                تماس با پشتیبانی
            </Button>
            <PopoverCustom>
                <PopoverTrigger className="flex items-center gap-2 bg-transparent ps-0 text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                    <div className="flex w-[50px] items-center justify-center rounded-lg bg-grayscale-50 p-3">
                        <More
                            className="rotate-90 text-grayscale-700"
                            size={18}
                        />
                    </div>
                </PopoverTrigger>

                <PopoverContent className="mt-2 w-[230px] overflow-hidden rounded-[0.5rem] p-0">
                    <ul className="flex list-none flex-col rounded-md bg-white">
                        <li className="cursor-pointer p-2 text-sm text-grayscale-900 hover:bg-primary-50">
                            نوشتن بازخورد
                        </li>
                        <li className="cursor-pointer p-2 text-sm text-grayscale-900 hover:bg-primary-50">
                            مشاهده فاکتور
                        </li>
                        <li className="cursor-pointer p-2 text-sm text-grayscale-900 hover:bg-primary-50">
                            لغو سفارش
                        </li>
                    </ul>
                </PopoverContent>
            </PopoverCustom>
        </div>
    )
}
