'use client'
import LayoutMobile from '@/components/mobileLayout'
import ShowTitlePageMobile from '@/components/mobileLayout/ShowTitlePageMobile'
import Modal2 from '@/components/modals/modal2'
import ShowTicket from '@/components/ticketing/ShowTicket'
import Input from '@/components/ticketing/ShowTicket/Input'
import UploadFileComponent from '@/components/ticketing/ShowTicket/UploadFileComponent'
import UserInfo from '@/components/ticketing/userInfo'
import { AttachSquare } from 'iconsax-react'
import { useTranslations } from 'next-intl'

export default function Tickets() {
    const t = useTranslations()

    return (
        <LayoutMobile title={t('tickets')} className='h-[100vh]'>
            <div className="relative mt-2 flex flex-row items-center justify-between gap-2 px-4 py-2">
                <ShowTitlePageMobile className="h-12 w-full rounded-2xl bg-grayscale-100 px-2 text-xl font-semibold leading-7 text-gray-950">
                    <UserInfo />
                </ShowTitlePageMobile>
                <div />
            </div>

            <ShowTicket className='max-h-[500px]' />

            <div
                className="sticky bottom-0 w-full flex flex-row items-start gap-2 bg-white p-6"
                style={{ direction: 'ltr' }}
            >
                <Input className="flex w-full flex-row items-start justify-between gap-2" />
                <Modal2
                    className="h-fit w-full max-w-[500px]"
                    component={UploadFileComponent}
                    modalName={t('photo-send')}
                    trigger={
                        <button>
                            <AttachSquare size="40" color="#FF8A65" />
                        </button>
                    }
                />
            </div>
        </LayoutMobile>
    )
}
