'use client'
import { FormEvent, useState } from 'react'
import { CheckBox, Input, InputPoints, TextArea, UploadImage } from '../form'
import Price from '../product/price'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import addReview from '@/queries/reviews/addReview'

export default function ModalWriteReview() {
    const [positive, setPositive] = useState<string[]>([])
    const [nagaitve, setNagative] = useState<string[]>([])
    const [filesID, setFilesID] = useState<string[]>()

    const queryClient = useQueryClient()

    const addReviewMutation = useMutation({
        mutationKey: ['Add review'],
        mutationFn: addReview,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['get-reviews'] })
        },
    })

    const submitForm = (e: FormEvent) => {
        e.preventDefault()

        const target = e.currentTarget as typeof e.currentTarget & {
            email: { value: string }
            password: { value: string }
        }

        addReviewMutation.mutate({
            title: 'string',
            content: 'string',
            rating: 0,
            positivePoints: ['string'],
            negativePoints: ['string'],
            tags: ['string'],
            isAnonymous: true,
            gallery: [
                {
                    fileId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                },
            ],
            productInstanceId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        })
    }
    return (
        <div className="relative h-dvh overflow-y-auto lg:h-[85vh] lg:overflow-y-auto">
            <div className="border-[#ddd] px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                    Write a review
                </p>
            </div>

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
                    Describe your point of view
                </p>

                <form
                    onSubmit={submitForm}
                    className="mt-5 flex flex-col gap-4"
                >
                    <Input label="Comment Title" />

                    <InputPoints label="Positive Points" data={setPositive} />
                    <InputPoints label="Negative Points" data={setNagative} />
                    <TextArea
                        label="Comment text"
                        placeholder="Enter a description..."
                    />
                    <UploadImage
                        label="Upload image (Optional)"
                        filesID={setFilesID}
                    />

                    <CheckBox label="Post a comment anonymously" />

                    <button
                        type="submit"
                        className="flex h-12 w-full items-center justify-center rounded-xl bg-[#3570DB] font-semibold text-white"
                    >
                        Register a comment
                    </button>
                </form>
            </div>
        </div>
    )
}
