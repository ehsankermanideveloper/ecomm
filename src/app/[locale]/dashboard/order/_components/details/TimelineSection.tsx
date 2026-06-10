import { Input, TextArea } from '@/components/form'
import Pdf from '@/components/icons/pdf'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { PiUpload } from 'react-icons/pi'

interface TimelineSectionProps {
    onSubmit: (title: string, description: string) => void
    onFileUpload: () => void
    timelineEntry: {
        date: string
        userName: string
        userAvatar: string
        title: string
        description: string
        images: string[]
        attachments: {
            name: string
            size: string
            progress: string
        }[]
    }
}

const TimelineSection = ({
    onSubmit,
    onFileUpload,
    timelineEntry,
}: TimelineSectionProps) => {
    const t = useTranslations()

    return (
        <div className="w-full rounded-2xl bg-white p-5">
            <h3 className="mb-4 text-lg font-semibold text-grayscale-900">
                {t('order-timeline-title')}
            </h3>
            <div className="mb-4">
                <Input
                    className="text-sm text-grayscale-700 placeholder:text-grayscale-700"
                    label={t('order-timeline-field-title')}
                    placeholder={t('order-timeline-title-placeholder')}
                />
            </div>
            <div className="mb-4">
                <TextArea
                    className="text-grayscale-700 placeholder:text-grayscale-700"
                    label={t('order-timeline-field-description')}
                    rows={4}
                    placeholder={t('order-timeline-description-placeholder')}
                />
            </div>
            <div className="mb-6 flex items-center gap-3">
                <Button>{t('order-timeline-submit')}</Button>
                <Button variant={'secondary'} className="gap-1">
                    <PiUpload />
                    <span>{t('order-timeline-attach-file')}</span>
                </Button>
            </div>
            <div className="orderDetailDescription relative flex flex-col pr-8">
                <div className="flex flex-col gap-3">
                    <p className="text-xs font-semibold text-grayscale-700">
                        {timelineEntry.date}
                    </p>
                    <div className="flex items-center gap-3">
                         <Image
                   loading="lazy"
                            className="overflow-hidden rounded-[50%]"
                            src={timelineEntry.userAvatar}
                            alt={t('order-timeline-user-avatar-alt')}
                            width={20}
                            height={20}
                        />
                        <span className="text-xs font-semibold text-grayscale-700">
                            {timelineEntry.userName}
                        </span>
                    </div>
                    <span className="text-xs font-normal text-grayscale-950">
                        {timelineEntry.title}
                    </span>
                    <p className="w-[60%] text-wrap text-xs font-semibold leading-5 text-grayscale-600">
                        {timelineEntry.description}
                    </p>
                    <div className="flex flex-col items-start gap-3">
                        <span className="text-xs font-semibold text-grayscale-700">
                            {t('order-timeline-images-label')}
                        </span>
                        <div className="flex items-center gap-2">
                            {timelineEntry.images.map((image, index) => (
                                <div
                                    key={index}
                                    className="flex h-[56px] w-[56px] items-center justify-center rounded-xl border border-grayscale-200 bg-grayscale-100"
                                >
                                     <Image
                   loading="lazy"
                                        src={image}
                                        alt={t('order-timeline-product-image-alt')}
                                        width={30}
                                        height={30}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-grayscale-700">
                            {t('order-timeline-attachments-label')}
                        </span>
                        <div className="flex w-[60%] cursor-pointer items-center gap-2 rounded-xl border border-grayscale-200 p-2">
                            <Pdf />
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold text-grayscale-950">
                                    {timelineEntry.attachments[0]?.name}
                                </span>
                                <span className="text-xs font-normal text-grayscale-700">
                                    {timelineEntry.attachments[0]?.size} –{' '}
                                    {timelineEntry.attachments[0]?.progress}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TimelineSection
