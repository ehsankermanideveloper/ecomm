import { FC, useMemo, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'

import { TCustomersImagesResult } from '@/queries/reviews/useCustomersImages'
import ShowAllDialog from '../productPage/components/productGallery/ShowAllDialog'

interface IProps {
    customerFiles: TCustomersImagesResult[]
}

const CustomerImages: FC<IProps> = ({ customerFiles }) => {
    const t = useTranslations()

    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const imagesList = useMemo(() => {
        return customerFiles
            .map((item) => item.files.map((file) => file))
            .flat()
    }, [customerFiles])

    const thumbnailLimit = 7
    const extraCount = imagesList.length - thumbnailLimit

    return (
        <section className="hidden flex-col gap-4 md:flex md:gap-6">
            <ShowAllDialog
                open={isDialogOpen}
                galleries={imagesList}
                onOpenChange={setIsDialogOpen}
            />

            <h3 className="text-base font-semibold text-grayscale-950 md:text-xl md:font-bold">
                {t('customer-images')}
            </h3>

            <div className="flex w-full items-center gap-4">
                {imagesList?.slice(0, thumbnailLimit)?.map((file, idx) => (
                    <div
                        key={idx}
                        className="group relative flex h-[139px] w-[139px] flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2]"
                    >
                        <Image
                            src={file.link}
                            alt={`Thumbnail ${idx}`}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                ))}

                {extraCount > 0 && (
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="group relative flex h-[138px] w-[138px] items-center justify-center overflow-hidden rounded-2xl text-lg"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${imagesList[thumbnailLimit].link})`,
                            }}
                        />

                        <div className="absolute inset-0 bg-black/50" />

                        <span className="relative z-10 text-3xl font-bold text-base-white">
                            {extraCount}+
                        </span>

                        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </button>
                )}
            </div>
        </section>
    )
}

export default CustomerImages
