import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { FC } from 'react'

interface IChangePassword {
    className?: string
}

export const ChangePassword: FC<IChangePassword> = ({ className }) => {
    return (
        <div className={cn('flex items-end justify-between', className)}>
            <div className="text-grayscale-700">
                <strong className="text-grayscale-900 font-semibold">رمز عبور</strong>
                <p>هنوز رمز عبوری برای حساب کاربری شما تعیین نشده است.</p>
            </div>
            <Button type="button" size={'sm'} variant={'secondary'}>
                تنظیم رمز عبور
            </Button>
        </div>
    )
}
