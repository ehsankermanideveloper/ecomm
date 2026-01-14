import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { Send2 } from 'iconsax-react'
import { FC } from 'react'
import { SectionDivider } from '../SectionDivider'

interface IPrivacy {
    className?: string
}

export const Privacy: FC<IPrivacy> = ({ className }) => {
    return (
        <SectionDivider
            title="شرایط و ضوابط"
            className={cn('grid gap-2 text-primary-600', className)}
        >
            <Link href={'/policy'} className="flex items-center gap-1">
                <span> سیاست حفظ حریم خصوصی</span>
                <Send2 />
            </Link>
            <Link href={'/policy'} className="flex items-center gap-1">
                <span> شرایط استفاده</span>
                <Send2 />
            </Link>
        </SectionDivider>
    )
}
