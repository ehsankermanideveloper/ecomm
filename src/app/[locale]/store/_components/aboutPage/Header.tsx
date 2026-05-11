import CustomImage from '@/components/image'
import { Separator } from '@/components/ui/separator'
import { Locale } from '@/i18n/routing'
import { formatDate } from '@/lib/formateDate'
import { cn } from '@/lib/utils'
import { Calendar, Location } from 'iconsax-react'
import { getLocale, getTranslations } from 'next-intl/server'
import { ReactNode } from 'react'
import { IStoreAbout } from '../../_api'

const InfoCard = ({
    Icon,
    title,
    value,
    className,
}: {
    Icon: ReactNode
    title: ReactNode
    value: ReactNode
    className?: string
}) => {
    return (
        <div
            className={cn(
                'relative flex gap-2 max-md:items-start md:flex-col',
                className
            )}
        >
            <div className="flex aspect-square w-6 items-center justify-center rounded-full bg-primary-50 text-primary-600 md:w-12">
                {Icon}
            </div>
            <div className="flex flex-1 flex-col gap-2 md:mt-2">
                <span className="text-xs text-gray-700 md:text-sm">
                    {title}
                </span>
                <strong className="text-xs font-semibold text-grayscale-950 md:text-base">
                    {value}
                </strong>
            </div>
        </div>
    )
}

interface IAboutSection {
    data?: IStoreAbout
}

export default async function AboutSection({ data }: IAboutSection) {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations()

    const { name, address, description, registeredAt, code, banners } = data!

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
                <h2 className="text-lg font-bold text-grayscale-950 md:text-2xl">
                    {t('about')} {name}
                </h2>
                {description?.html && (
                    <div
                        dangerouslySetInnerHTML={{
                            __html: description?.html,
                        }}
                    />
                )}

                <div className="relative grid grid-cols-2 gap-4 pb-8 md:grid-cols-4 md:gap-3 lg:!mt-6">
                    <InfoCard
                        Icon={<Location className="size-4 md:size-6" />}
                        title={t('location')}
                        value={address?.city?.name ?? ''}
                    />
                    {registeredAt && (
                        <InfoCard
                            Icon={<Calendar className="size-4 md:size-6" />}
                            title={t('membership-date')}
                            value={formatDate(registeredAt, locale, {
                                format: 'dd MMMM yyyy',
                                timeZone: 'Asia/Kabul',
                            })}
                        />
                    )}
                    {/* <Separator className="md:hidden" />
                    <Separator className="md:hidden" /> */}
                    {/* {code && (
                        <InfoCard
                            Icon={<Hashtag className="size-4 md:size-6" />}
                            title={t('store-id')}
                            value={code}
                        />
                    )} */}
                    {/* <InfoCard
                        Icon={<Building className='md:size-6 size-4' />}
                        title="کتگوری"
                        value="اجناس برقی"
                    /> */}
                    <Separator
                        orientation="vertical"
                        className="absolute left-1/2 top-1 h-11 -translate-x-1/2 md:hidden"
                    />
                    <Separator
                        orientation="vertical"
                        className="absolute bottom-1 left-1/2 h-11 -translate-x-1/2 md:hidden"
                    />
                </div>
            </div>
            <div className="hidden md:block">
                {banners?.[0].images?.[0]?.file?.link && (
                    <CustomImage
                        src={banners?.[0].images?.[0]?.file?.link}
                        alt=""
                        width={644}
                        height={325}
                        className="overflow-hidden rounded-[20px]"
                        unoptimized
                    />
                )}
            </div>
        </div>
    )
}
