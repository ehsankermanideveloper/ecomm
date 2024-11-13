import type { FC } from 'react'
import ContainerPrimary from '../containers/primary'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'

interface CopyRightProps {}

const CopyRight: FC<CopyRightProps> = ({}) => {
    const copyright = useTranslations('footer.copyright')
    return (
        <div className="bg-[#D9D9D9]">
            <ContainerPrimary className="flex flex-row items-center justify-between py-6 text-sm">
                <span>{copyright('title')}</span>
                <Link
                    // @ts-expect-error
                    href={`/terms`}
                    className="hover:underline"
                >
                    {copyright('terms')}
                </Link>
            </ContainerPrimary>
        </div>
    )
}
export default CopyRight
