'use client'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { HuobiToken } from 'iconsax-react'
import Image from 'next/image'
import { FC, useId } from 'react'
import Title from '../carousels/carousel/Title'
import ContainerPrimary from '../containers/primary'

interface IProductGridProps extends WidgetsType<ProductPLP> {
    className?: string
    subTitle?: string
}

export const ProductGrid: FC<IProductGridProps> = (props) => {
    const id = useId()
    const { isDesktop } = useResponsive()
    const dir = useDir()

    const data = props?.data ?? []
    return (
        <ContainerPrimary className={cn('space-y-6', props?.className)}>
            <Title
                title={props?.title}
                subTitle={props?.subTitle}
                icon={
                    <HuobiToken
                        size={isDesktop ? 30 : 20}
                        className="text-error-500"
                    />
                }
                url={props?.viewAll?.url}
            />
            <div className="scroll-md overflow-x-auto">
                <div className="w-[1312px] columns-4 lg:gap-12">
                    {data?.map((item, index) => (
                        <Link
                            href={{
                                pathname: '/product/[slug]',
                                params: { slug: item?.slug },
                            }}
                            key={id + index}
                            className={cn(
                                'relative mb-2 block h-[78px] before:absolute before:bottom-0 before:left-0 before:h-px before:w-[calc(100%-88px)] before:bg-grayscale-100 lg:mb-4 lg:h-[88px]',
                                index % 3 === 2 && 'before:bg-transparent'
                            )}
                        >
                            <div className="flex items-start gap-3 lg:items-center lg:gap-4">
                                <Image
                                    src={item?.gallery?.[0]?.url ?? ''}
                                    className="inline-block h-[72px] w-[72px] rounded-xl"
                                    alt=""
                                    width={72}
                                    height={72}
                                />
                                <h3 className="text-sm text-grayscale-950 max-lg:line-clamp-1">
                                    {item?.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </ContainerPrimary>
    )
}
