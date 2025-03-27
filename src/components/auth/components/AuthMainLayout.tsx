import LogoWithText from '@/components/logo/logoWithText'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import type { FC, ReactNode } from 'react'
import bgImage from '../../../../public/images/auth/bgAuth.png'

interface AuthMainLayoutProps {
    children: ReactNode
    className?: string
}

const AuthMainLayout: FC<AuthMainLayoutProps> = ({ children, className }) => {
    const translateAuth = useTranslations()
    return (
        <div
            className={cn(
                '-mt-5 flex h-[95%] w-full flex-col justify-between bg-white p-5 pt-0  lg:h-[740px] lg:w-[400px]',
                className
            )}
            style={{
                backgroundImage: `url(${bgImage.src})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className="">
                <LogoWithText className="w-32" />
            </div>

            <div className="h-full py-5">{children}</div>

            <div className="flex flex-col items-center">
                <p className="text-sm font-normal text-[#4b737e]">
                    {translateAuth('terms-1')}
                </p>
                <Link
                    // @ts-expect-error
                    href={'/terms'}
                    className="flex gap-1 text-grayscale-950"
                >
                    <div
                        dangerouslySetInnerHTML={{
                            __html: translateAuth.raw('terms-2'),
                        }}
                    />
                </Link>
            </div>
        </div>
    )
}
export default AuthMainLayout
