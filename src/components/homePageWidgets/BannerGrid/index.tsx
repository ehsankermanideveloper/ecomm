import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import Image from 'next/image'
import { FC } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import useIdGen from '@/hooks/useIdGen'
import img1 from './assets/1.png'
import img2 from './assets/2.png'
import img3 from './assets/3.png'
import img4 from './assets/4.png'

const fakeData = [
    {
        image: img1,
        link: '',
        alt: '',
    },
    {
        image: img2,
        link: '',
        alt: '',
    },
    {
        image: img3,
        link: '',
        alt: '',
    },
    {
        image: img4,
        link: '',
        alt: '',
    },
]

interface IBannerGridProps {
    data?: any[]
    className?: string
    style: '1' | '2' | '3' | '4'
}

export const BannerGrid: FC<IBannerGridProps> = (props) => {
    const id = useIdGen()
    if (props?.style === '1') {
        return (
            <ContainerPrimary
                className={cn(
                    'grid grid-cols-2 gap-2 md:gap-4',
                    props?.className
                )}
            >
                {fakeData?.map((item, index) => (
                    <Link
                        // @ts-expect-error
                        href={item?.link}
                        key={'banner-' + id + index}
                        className="w-full"
                    >
                        {item?.image && (
                            <Image
                                src={item?.image}
                                alt={item?.alt}
                                className="h-auto w-full"
                            />
                        )}
                    </Link>
                ))}
            </ContainerPrimary>
        )
    }

    return null
}
