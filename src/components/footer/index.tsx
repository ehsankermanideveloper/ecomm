'use client'
import { useMemo, type FC } from 'react'

import useLargeScreen from '@/hooks/useLargeScreen'
import { usePathname } from '@/navigation'
import FooterLinks from './FooterLinks'
import MobileNavigation from './MobileNavigation'
import { SupportResult } from '@/queries/settings/useSupport'
import useResponsive from '@/lib/useResponsive'

interface indexProps {
supportData?: SupportResult
}

const Footer: FC<indexProps> = ({ supportData }) => {
const pathname = usePathname()
const { isDesktop } = useResponsive()

const isShow = useMemo(
() => pathname === '/reviews' || pathname === '/landing/seller',
[pathname]
)

return (
<>
<div className="mt-auto max-lg:pb-20">
{/* <FeedbackSection /> */}
{(isDesktop ||
!(
pathname.includes('/dashboard') ||
pathname.includes('/cart')
)) && <FooterLinks supportData={supportData} />}
{/* <DownloadSection /> */}
</div>
{(!isDesktop && pathname.includes('/product')) || isShow ? null : (
<div className="relative flex w-full lg:hidden">
<MobileNavigation />
</div>
)}
</>
)
}
export default Footer