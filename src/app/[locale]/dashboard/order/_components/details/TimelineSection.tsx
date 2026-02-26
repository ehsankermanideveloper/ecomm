import { Input, TextArea } from '@/components/form'
import Pdf from '@/components/icons/pdf'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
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
    return (
        <div className="w-full rounded-2xl bg-white p-3">
            <h3 className="mb-4 text-lg font-semibold text-grayscale-900">
                جدول زمانی
            </h3>
            <div className="mb-4">
                <Input
                    className="text-sm text-grayscale-700 placeholder:text-grayscale-700"
                    label="عنوان"
                    placeholder="عنوان را وارد کنید"
                />
            </div>
            <div className="mb-4">
                <TextArea
                    className="text-grayscale-700 placeholder:text-grayscale-700"
                    label="توضیحات"
                    rows={4}
                    placeholder="توضیحات را وارد نمایید..."
                />
            </div>
            <div className="mb-6 flex items-center gap-3">
                <Button>ارسال</Button>
                <Button variant={'secondary'} className="gap-1">
                    <PiUpload />
                    <span>پیوست فایل</span>
                </Button>
            </div>
            <div className="orderDetailDescription relative flex flex-col pr-12">
                <div className="flex flex-col gap-3">
                    <p className="text-xs font-semibold text-grayscale-700">
                        {timelineEntry.date}
                    </p>
                    <div className="flex items-center gap-3">
                        <Image
                            className="overflow-hidden rounded-[50%]"
                            src={timelineEntry.userAvatar}
                            alt="user avatar"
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
                            تصاویر:
                        </span>
                        <div className="flex items-center gap-2">
                            {timelineEntry.images.map((image, index) => (
                                <div
                                    key={index}
                                    className="flex h-[56px] w-[56px] items-center justify-center rounded-xl border border-grayscale-200 bg-grayscale-100"
                                >
                                    <Image
                                        src={image}
                                        alt="product image"
                                        width={30}
                                        height={30}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-grayscale-700">
                            پیوست ها:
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
