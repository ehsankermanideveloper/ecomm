import { cn } from '@/lib/utils'
import { FC } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import ShowStaticBanner from '../ShowStaticBanner'

interface IBannerGridProps extends WidgetsType<BannerData> {
    className?: string
    style: '1' | '2' | '3' | '4'
}

const BannerGrid: FC<IBannerGridProps> = (props) => {
    if (props?.style === '1') {
        return (
            <ContainerPrimary
                className={cn(
                    'grid grid-cols-2 gap-2 md:gap-4',
                    props?.className
                )}
            >
                {props?.data?.map((item) => (
                    <ShowStaticBanner
                        height={350}
                        width={700}
                        key={item?.brandId}
                        href={item?.data?.href}
                        img={item?.data?.img?.desktop?.file?.link}
                        imgMobile={item?.data?.img?.mobile?.file?.link}
                        className="max-lg:!px-0"
                    />
                ))}
            </ContainerPrimary>
        )
    }

    return null
}

export default BannerGrid
