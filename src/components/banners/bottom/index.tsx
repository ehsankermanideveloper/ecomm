'use client'

import { CreateTicket } from '@/components/ticketing'
import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import ContainerPrimary from '../../containers/primary'
import bannerData from '../banner/bannerData'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'

export default function BannersBottom() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="mt-5 lg:mt-10">
            <CreateTicket
                trigger={
                    <button className="w-full select-none">
                        <Image
                            width={1366}
                            height={360}
                            src={banner?.[9]?.image}
                            alt=""
                            className="w-full"
                        />
                    </button>
                }
                refType={TicketTypeEnum.BULK_ORDER}
                // refId={TicketTypeEnum.BULK_ORDER}
            />
        </ContainerPrimary>
    )
}
