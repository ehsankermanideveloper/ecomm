'use client'
import React, { FormEvent, SyntheticEvent, useState } from 'react'
import ContainerModal from '../container__modal'
import Price from '../product/price'
import FormInput from '../form__input'
import FormInputPoints from '../form__input-points'
import FormTextArea from '../form__textarea'
import FormUploadImage from '../form__upload-image'
import FormCheckBox from '../form__checkbox'

export default function ButtonWriteReview() {
    const [status, setStatus] = useState(false)

    const [positive, setPositive] = useState<string[]>([])
    const [nagaitve, setNagative] = useState<string[]>([])
    const [uploadImage, setUploadImage] = useState<File>()

    const handleClick = () => {
        setStatus(true)
    }

    const submitForm = (e: FormEvent) => {
        e.preventDefault()

        const target = e.currentTarget as typeof e.currentTarget & {
            email: { value: string }
            password: { value: string }
        }
    }

    return (
        <>
            <button
                className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white"
                onClick={handleClick}
            >
                Write a review
            </button>

            <ContainerModal
                status={status}
                setStatus={setStatus}
                className="max-w-xl"
                title={
                    <p className="text-2xl font-bold text-[#212121]">
                        Write a review
                    </p>
                }
            >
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
                        <FormInput label="Comment Title" />

                        <FormInputPoints
                            label="Positive Points"
                            data={setPositive}
                        />
                        <FormInputPoints
                            label="Negative Points"
                            data={setNagative}
                        />
                        <FormTextArea
                            label="Comment text"
                            placeholder="Enter a description..."
                        />
                        <FormUploadImage
                            label="Upload image (Optional)"
                            handleFile={setUploadImage}
                        />

                        <FormCheckBox label="Post a comment anonymously" />

                        <button
                            type="submit"
                            className="flex h-12 w-full items-center justify-center rounded-xl bg-[#3570DB] font-semibold text-white"
                        >
                            Register a comment
                        </button>
                    </form>
                </div>
            </ContainerModal>
        </>
    )
}
