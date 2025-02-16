import type { FC } from 'react'
import BackButtonMobile from '../../mobileLayout/BackButtonMobile'
import ShowTitlePageMobile from '../../mobileLayout/ShowTitlePageMobile'
import { cn } from '@/lib/utils'
import TicketsList from '../showTicketsListUser'
import { useTicketId } from '../lib/useTicketId'
import ShowTicket from '../ShowTicket'
import UserInfo from '../userInfo'
import Input from '../ShowTicket/Input'
import Modal2 from '@/components/modals/modal2'
import UploadFileComponent from '../ShowTicket/UploadFileComponent'
import { AttachSquare } from 'iconsax-react'
import { useTranslations } from 'next-intl'

interface MobileLayoutProps {
    className?: string
}

const MobileLayout: FC<MobileLayoutProps> = ({ className }) => {
    const t = useTranslations()
    const { ticketId } = useTicketId()

    if (ticketId)
        return (
            <div
                className={cn(
                    'fixed bottom-96 left-0 right-0 top-0 z-[51] flex flex-col gap-0',
                    className
                )}
            >
                <div className="relative mt-2 flex flex-row items-center justify-between gap-2 px-4 py-2">
                    <BackButtonMobile className="w-16" />
                    <ShowTitlePageMobile className="h-12 w-full rounded-2xl bg-grayscale-100 px-2 text-xl font-semibold leading-7 text-gray-950">
                        <UserInfo />
                    </ShowTitlePageMobile>
                    <div />
                </div>

                <ShowTicket className="h-full" />
                <div className="sticky flex w-full flex-row bg-white pb-5" style={{direction:'ltr'}}>
                    <Input className="flex w-full flex-row items-center justify-between gap-2 p-2" />
                    <Modal2
                        className="h-fit w-full max-w-[500px]"
                        component={UploadFileComponent}
                        modalName={t('photo-send')}
                        trigger={
                            <button>
                                <AttachSquare size="50" color="#FF8A65" />
                            </button>
                        }
                    />
                </div>
            </div>
        )
    return (
        <div className={cn('flex h-full flex-col justify-start', className)}>
            <div className="flex flex-row items-center justify-between px-4 py-6">
                <BackButtonMobile />
                <ShowTitlePageMobile className="text-xl font-semibold leading-7 text-gray-950">
                    {t('header.user.tickets')}
                </ShowTitlePageMobile>
                <div />
            </div>

            <TicketsList />
        </div>
    )
}
export default MobileLayout
