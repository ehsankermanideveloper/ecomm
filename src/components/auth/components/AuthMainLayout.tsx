import LogoWithText from '@/components/logo/logoWithText'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import type { FC, ReactNode } from 'react'
import bgImage from '../../../../public/images/auth/bgAuth.png'

interface AuthMainLayoutProps {
    children: ReactNode
    onClose?: () => void
    className?: string
}

const AuthMainLayout: FC<AuthMainLayoutProps> = ({
    children,
    className,
    onClose = () => {},
}) => {
    const translateAuth = useTranslations()
    return (
        <div
            className={cn(
                '-mt-5 flex h-[95%] w-full flex-col justify-between bg-white lg:h-[740px] lg:w-[400px]',
                className
            )}
            style={{
                backgroundImage: `url(${bgImage.src})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className="px-5 py-4">
                <LogoWithText link={false} />
            </div>

            <div className="h-full p-5">{children}</div>

            <div className="mx-auto max-w-[400px] whitespace-normal break-normal border-t border-grayscale-100 p-3 text-center text-sm leading-relaxed text-grayscale-700">
                {translateAuth(
                    'By-continuing-you-acknowledge-that-you-have-read-and-agree-to-our'
                )}

                <Link
                    //@ts-ignore
                    href="/terms"
                    className="font-semibold text-primary-600 underline"
                    onClick={onClose}
                >
                    {` ${translateAuth('Terms-of-Use')} `}
                </Link>
                {` ${translateAuth('and')} `}
                <Link
                    //@ts-ignore
                    href="/policy"
                    className="font-semibold text-primary-600 underline"
                    onClick={onClose}
                >
                    {` ${translateAuth('Privacy-policy')} `}
                </Link>
            </div>
        </div>
    )
}
export default AuthMainLayout
