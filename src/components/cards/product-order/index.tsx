'use client'
import ButtonModal from '@/components/buttons/modal'
import { cardOrderContext } from '@/components/dashboard/order/details'
import { CheckBox } from '@/components/form'
import Image from '@/components/image'
import ReviewCount from '@/components/product/reviewCount'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { OrderItems } from '@/queries/order/type'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { Edit2, Message } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { useContext } from 'react'

export default function CardOrderItem({
    id,
    product,
    productInstance,
    qty,
    status,
    store,
}: OrderItems) {
    const { slug, code } = useParams()
    const ctx = useContext(cardOrderContext)
    const repurchase = ctx?.repurchase
    const setRepurchase = ctx?.setRepurchase
    const returnList = ctx?.returnList
    const setReturnList = ctx?.setReturnList
    const review = productInstance?.reviews

    const colors = productInstance?.fieldsValue.filter(
        (v) => v.type === 'color'
    )[0]

    const handleCheckbox = (e: any) => {
        if (e.currentTarget.checked) {
            setReturnList([...returnList, productInstance?.id])
        } else {
            setReturnList(returnList?.filter((v) => v !== productInstance?.id))
        }
    }

    return (
        <>
            <div className="flex items-center gap-3">
                {repurchase && <CheckBox onChange={(e) => handleCheckbox(e)} />}
                <div className="flex w-full items-center gap-4">
                    <div className="overflow-hidden rounded-md">
                        <Image
                            src={product?.galleries[0]?.file?.link}
                            alt=""
                            width={72}
                            height={72}
                        />
                    </div>

                    <div className="flex flex-1 gap-2.5 text-[#252525]">
                        <div className="flex flex-col gap-1.5">
                            <p className="text-base font-semibold">
                                {productInstance?.title}
                            </p>

                            <div className="flex items-center gap-4 text-sm font-medium">
                                <div className="flex items-center gap-1 text-[#888888]">
                                    Color:
                                    <span
                                        className="ms-1 aspect-square w-4 rounded-full"
                                        style={{
                                            backgroundColor: colors?.value,
                                        }}
                                    />
                                    <span>{colors?.value}</span>
                                </div>

                                {false && <span>12 Month Warranty</span>}

                                <Link
                                    href={`/store/${store?.code}`}
                                    className="text-[#C69B08] underline"
                                >
                                    {store?.name}
                                </Link>
                            </div>
                        </div>

                        <span className="ms-auto text-lg font-bold">
                            {productInstance?.price}$
                        </span>

                        <span className="ms-auto text-lg font-bold">
                            <CreateTicket
                                title={`Return Item from Order #${code}`}
                                trigger={
                                    <Button className="flex aspect-square h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm-light lg:h-12 lg:w-12">
                                        Return this Item
                                    </Button>
                                }
                                refSubject={`${productInstance?.slug}`}
                                refId={productInstance?.id}
                                refType={TicketTypeEnum.ORDER}
                            />
                        </span>
                    </div>
                </div>
            </div>
            {slug === 'delivered' && code && (
                <div className="flex items-center">
                    <ReviewCount rate={4.6} title="Your Review Point" />

                    {/* button */}

                    <ButtonModal
                        activeModal="write-review"
                        query={`?productInstanceId=${productInstance?.id}?type=edit`}
                        className={`ms-auto flex items-center gap-2.5 rounded-md border px-[10.5rem] py-2.5 font-semibold ${review?.length ? 'border-[#FDF4F3] bg-[#FDF4F3] text-[#AA332B]' : 'border-[#2B59C3] bg-[#2B59C3] text-white'}`}
                        style={{
                            boxShadow: `0px 1px 2px 0px ${review?.length ? '#1018280D' : '#1018280D'}`,
                        }}
                    >
                        {review?.length ? (
                            <>
                                <Edit2 size="1.25rem" />
                                Edit a Review
                            </>
                        ) : (
                            <>
                                <Message size="1.25rem" />
                                Write a Review
                            </>
                        )}
                    </ButtonModal>
                </div>
            )}
        </>
    )
}
