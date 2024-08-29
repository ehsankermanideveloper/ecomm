'use client'
import Price from '@/components/prices/price'
import useUrl from '@/hooks/useUrl'
import { useSearchParams } from 'next/navigation'
import { FormEvent, useContext, useState } from 'react'
import { CheckBox, TextArea, UploadImage } from '../../form'
import { FileType } from '../../form/uploadImage/type'
import { cardOrderContext } from '@/components/dashboard/order/details'

export default function ModalOrderReturn() {
    const searchParams = useSearchParams()
    const productInstanceId = searchParams.get('productInstanceId')

    const ctx = useContext(cardOrderContext)

    const returnList = ctx?.returnList

    const url = useUrl()

    const [filesID, setFilesID] = useState<FileType[]>()
    const [content, setContent] = useState<string>('')

    const [error, setError] = useState<string>()

    const submitForm = (e: FormEvent) => {
        e.preventDefault()
        if (returnList.length)
            alert('This endpoint not create! you can only cancel order.')
    }

    return (
        <form onSubmit={submitForm} className="relative h-dvh lg:h-[85vh]">
            <div className="border-border-primary px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                    Returning reason
                </p>
            </div>

            <div className="h-[80vh] overflow-y-auto lg:pb-20">
                <div className="flex items-center gap-4 border-b border-[#DDDDDD] p-4">
                    <div className="aspect-square w-40 overflow-hidden rounded-2xl">
                        <img src="/images/product/phone-1.png" />
                    </div>

                    <div className="flex flex-col">
                        <p className="text-xl font-semibold text-black">
                            Restored Apple iPhone 15 128GB - Green (Factory
                            Unlocked) (Refurbished)
                        </p>

                        <Price
                            currency="$"
                            discount={35}
                            price="685.99"
                            className="text-xl"
                        />
                    </div>
                </div>

                <div className="px-4 py-5">
                    <p className="font-xl text-xl font-semibold text-black">
                        Choose or Describe your Reason for Returning
                    </p>

                    {error && <p className="text-error">{error}</p>}

                    <div className="mt-5 flex flex-col gap-4">
                        <CheckBox label="Wrong Color Sent" />
                        <CheckBox label="It is different from the product photo" />
                        <CheckBox label="The product is damaged" />
                        <CheckBox label="Another Reason" />

                        <TextArea
                            label="Describe your problem "
                            placeholder="Enter a description..."
                            value={content}
                            onChange={(e) => setContent(e.currentTarget.value)}
                        />
                        <UploadImage
                            label="Upload image (Optional)"
                            filesID={setFilesID}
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
