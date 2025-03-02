'use client'
import ShowTitlePageMobile from '@/components/mobileLayout/ShowTitlePageMobile'
import Modal2 from '@/components/modals/modal2'
import ShowTicket from '@/components/ticketing/ShowTicket'
import UploadFileComponent from '@/components/ticketing/ShowTicket/UploadFileComponent'
import UserInfo from '@/components/ticketing/userInfo'
import { Input } from '@/components/ui/input'
import { AttachSquare } from 'iconsax-react'
import { useTranslations } from 'next-intl'

export default function Tickets() {
    const t = useTranslations()

    return (
        <div className="flex-1">
            <div className="relative mt-2 flex flex-row items-center justify-between gap-2 px-4 py-2">
                <ShowTitlePageMobile className="h-12 w-full rounded-2xl bg-grayscale-100 px-2 text-xl font-semibold leading-7 text-gray-950">
                    <UserInfo />
                </ShowTitlePageMobile>
                <div />
            </div>

            <ShowTicket className="flex-1" />

            <div
                className="sticky flex w-full flex-row bg-white pb-5"
                style={{ direction: 'ltr' }}
            >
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
}
