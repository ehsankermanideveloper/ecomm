import { FC, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'

import ShowAllDialog from '../productPage/components/productGallery/ShowAllDialog'
import { Galleries } from '../../type'
import { GetProductBySlugResult } from '@/queries/product/useProductData'

interface IProps {
    imagesList: Galleries['file'][]
    productSSR?: GetProductBySlugResult
}

const CustomerImages: FC<IProps> = ({ imagesList, productSSR }) => {
    const t = useTranslations()

    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const thumbnailLimit = 7
    const extraCount = imagesList.length - thumbnailLimit

    return (
        <section className="hidden flex-col gap-4 md:flex md:gap-6">
            <ShowAllDialog
                productName={productSSR?.product?.name??''}
                open={isDialogOpen}
                galleries={imagesList}
                onOpenChange={setIsDialogOpen}
            />

            <span className="text-base font-semibold text-grayscale-950 md:text-xl md:font-bold">
                {t('customer-images')}
            </span>

            <div className="flex w-full items-center gap-4">
                {imagesList?.slice(0, thumbnailLimit)?.map((file, idx) => (
                    <div
                        onClick={() => {
                            setIsDialogOpen(true)
                        }}
                        key={idx}
                        className="group relative flex h-[139px] w-[139px] flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-transparent bg-[#F2F2F2]"
                    >
                         <Image
                   loading="lazy"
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
                        <span
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${imagesList[thumbnailLimit].link})`,
                            }}
                        />

                        <span className="absolute inset-0 bg-black/50" />

                        <span className="relative z-10 text-3xl font-bold text-base-white">
                            {extraCount}+
                        </span>

                        <span className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </button>
                )}
            </div>
        </section>
    )
}

export default CustomerImages
