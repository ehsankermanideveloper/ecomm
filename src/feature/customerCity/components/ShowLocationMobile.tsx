import CustomModal from '@/components/modals/CustomModal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ArrowRight2, Location } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import useSelectedCity from '../hooks/useSelectedCity'
import SelectLocationContent from './SelectLocationContent'

const CUSTOMER_CITY_UPDATED_EVENT = 'customer-city-updated'

export default function ShowLocationMobile() {
    const t = useTranslations()

    const locale = useLocale()

    const [, setCookieVersion] = useState(0)

    const { city } = useSelectedCity()

    useEffect(() => {
        const onCityUpdated = () => setCookieVersion((v) => v + 1)
        window.addEventListener(CUSTOMER_CITY_UPDATED_EVENT, onCityUpdated)
        return () =>
            window.removeEventListener(
                CUSTOMER_CITY_UPDATED_EVENT,
                onCityUpdated
            )
    }, [])

    const displayText = city?.name ?? t('select-location')

    return (
        <CustomModal
            trigger={
                <Button
                    variant="ghost"
                    className="flex w-full cursor-pointer flex-row items-center justify-start gap-1 font-normal hover:!bg-transparent data-[state=open]:!bg-transparent"
                >
                    <Location className="mb-1 h-6 w-6 shrink-0" />
                    <span
                        dir="ltr"
                        className="line-clamp-1 flex max-w-40 flex-row justify-start"
                    >
                        {displayText}
                    </span>

                    <span>
                        <ArrowRight2
                            className={cn(
                                'ms-10',
                                locale === 'en' ? 'rotate-0' : 'rotate-180'
                            )}
                        />
                    </span>
                </Button>
            }
            modalName=""
            component={(props) => (
                <div className="z-[999] w-[25rem] max-w-[calc(100vw-2rem)] overflow-hidden p-4">
                    <SelectLocationContent handleClose={props.handleClose} />
                </div>
            )}
        />
    )
}
