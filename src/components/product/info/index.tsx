'use client'
import ButtonFavorite from '@/components/buttons/favorite'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { CreateTicket } from '@/components/ticketing'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { NoteRemove } from 'iconsax-react'

import Divider from '@/components/divider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { Fragment } from 'react'
import FeatureColors from '../features/colors'
import FeatureSelect from '../features/select'
import ShowProperties from './ShowProperties'

interface InformationProductProps {
    productSSR?: GetProductBySlugResult
    className?: string
}

export default function InformationProduct({
    productSSR,
    className,
}: InformationProductProps) {
    const { attributes, suggestedInstance, product } = useProductData()

    const productInstanceSlug = suggestedInstance?.slug
    const productInstanceId = suggestedInstance?.id

    const name = new DOMParser().parseFromString(
        product?.name ?? productSSR?.product?.name ?? '',
        'text/html'
    ).documentElement.textContent

    return (
        <div
            className={cn(
                'top-10 z-10 flex flex-1 flex-col  p-4',
                className
            )}
        >
            <div className="flex flex-col gap-6 py-3">
                <div className="flex flex-row justify-start">
                    <div className="flex w-full flex-col gap-2">
                        <h1 className="text-lg font-semibold">{name}</h1>
                    </div>
                    <div className="relative flex flex-row justify-start gap-0">
                        <CreateTicket
                            refSubject={productInstanceSlug}
                            trigger={
                                <Button
                                    className="p-2"
                                    variant={'ghost'}
                                    title="Report This item"
                                >
                                    <NoteRemove />
                                </Button>
                            }
                            refId={productInstanceId}
                            refType={TicketTypeEnum.PRODUCT}
                        />
                        <ModalShareLinkSocial />

                        <ButtonFavorite
                            style={1}
                            place="page"
                            
                            productId={product?.id}
                            productInstanceSlug={productInstanceSlug}
                            productInstanceId={productInstanceId}
                        />
                    </div>
                </div>
                <Divider className="bg-grayscale-300" direction="horizontal" />
                {!product?.isSimpleProduct && (
                    <div>
                    
                        {attributes?.map((item, index) => {
                            return (
                                <Fragment key={index}>
                                    {index > 0 && (
                                        <Divider
                                            className="my-6  bg-grayscale-300"
                                            direction="horizontal"
                                        />
                                    )}
                                    {item?.field.type === 'select' && (
                                        <FeatureSelect
                                            {...item}
                                            index={index}
                                        />
                                    )}

                                    {item?.field.type === 'color' && (
                                        <FeatureColors
                                            {...item}
                                            index={index}
                                        />
                                    )}
                                </Fragment>
                            )
                        })}
                        <Divider
                            className="my-6 bg-grayscale-300"
                            direction="horizontal"
                        />
                    </div>
                )}
            </div>
            <ShowProperties />
        </div>
    )
}
