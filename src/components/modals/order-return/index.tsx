'use client'
import { cardOrderContext } from '@/app/[locale]/dashboard/order/_components/shared/OrderDetailsList'
import useUrl from '@/hooks/useUrl'
import { withRouteLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
import {
    TicketTypeEnum,
    useTicketingData,
} from '@/queries/ticketing/useTicketingData'
import Image from 'next/image'
import { useParams, useSearchParams } from 'next/navigation'
import { useContext, useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { TextArea, UploadImage } from '../../form'
import { FileType } from '../../form/uploadImage/type'

interface IFormInput {
    about?: string
    title: string
    message: string
}

export default function ModalOrderReturn({ id }: { id: string }) {
    const searchParams = useSearchParams()
    const productInstanceId = searchParams.get('productInstanceId')

    const ctx = useContext(cardOrderContext)

    const returnList = ctx?.returnList
    const params = useParams()
    const code = params?.code as string
    const url = useUrl()

    const [content, setContent] = useState<string>('')

    const [error, setError] = useState<string>()

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    const { createTicket } = useTicketingData()
    const [fileIds, setFileIds] = useState<FileType[]>([])
    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        createTicket.mutate({
            fileIds: fileIds?.map((file) => file?.id),
            message: `${returnList.map((item) => item?.productInstance?.title + '(instance Id==> ' + item?.productInstance?.id + ') \n')}  
            
            ${content}`,
            refId: id,
            refType: TicketTypeEnum.ORDER,
            title: `return order items from #${code}`,
        })
    }

    useEffect(() => {
        if (createTicket?.isSuccess) {
            ctx?.setRepurchase(false)
            ctx?.setReturnList([])
            if (typeof window !== 'undefined') {
                withRouteLoadingSuppressed(() => {
                    window.history.pushState(null, '', url)
                })
            }
            reset()
        }
    }, [createTicket?.isSuccess])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative h-dvh lg:h-[85vh]"
        >
            <div className="border-border-primary px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                    Returning reason
                </p>
            </div>

            <div className="h-[80vh] overflow-y-auto lg:pb-20">
                {returnList.map((item) => (
                    <div
                        key={item?.id}
                        className="flex items-center gap-4 border-b border-[#DDDDDD] p-4"
                    >
                         <Image
                   loading="lazy"
                            width={200}
                            priority={false}
                            height={200}
                            alt=""
                            className="h-10 w-10 rounded-lg"
                            src={
                                item?.productInstance?.gallery?.[0]?.file
                                    ?.link || ''
                            }
                        />

                        <div className="flex flex-col">
                            <p className="text-sm font-semibold text-black">
                                {item.productInstance?.title}
                            </p>
                        </div>
                    </div>
                ))}

                <div className="px-4 py-5">
                    {/* <p className="font-xl text-xl font-semibold text-black">
                        Choose or Describe your Reason for Returning
                    </p> */}

                    {error && <p className="text-error">{error}</p>}

                    <div className="mt-5 flex flex-col gap-4">
                        {/* <CheckBox label="Wrong Color Sent" />
                        <CheckBox label="It is different from the product photo" />
                        <CheckBox label="The product is damaged" />
                        <CheckBox label="Another Reason" /> */}

                        <TextArea
                            label="Describe your problem "
                            placeholder="Enter a description..."
                            value={content}
                            onChange={(e) => setContent(e.currentTarget.value)}
                        />
                        <UploadImage
                            label="Upload image (Optional)"
                            filesID={setFileIds}
                        />
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 z-30 w-full bg-white p-4 shadow-lg-medium">
                <button
                    type="submit"
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-primary-600 font-semibold text-white"
                >
                    Return Product
                </button>
            </div>
        </form>
    )
}
