import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { UploadImage } from '@/components/form/uploadImage'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
    TicketTypeEnum,
    useTicketingData,
} from '@/queries/ticketing/useTicketingData'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface CreateTicketFormProps {
    handleClose?: () => void
    title?:string
    refId?: string
    refType?: TicketTypeEnum
    refSubject?: ReactNode | string
}

interface IFormInput {
    about?: string
    title: string
    message: string
}

const CreateTicketForm: FC<CreateTicketFormProps> = ({
    title,
    handleClose,
    refId,
    refType,
    refSubject,
}) => {
    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    const { createTicket } = useTicketingData()
    const [fileIds, setFileIds] = useState<{ id: string; link: string }[]>([])
    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        createTicket.mutate({
            fileIds: fileIds?.map((file) => file?.id),
            message: data?.message,
            refId: refId ?? '',
            refType: refType ?? TicketTypeEnum.OTHER,
            title: data?.title,
        })
    }

    useEffect(() => {
        if (createTicket?.isSuccess && handleClose) {
            handleClose()
            reset()
        }
    }, [createTicket?.isSuccess])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col items-start justify-center gap-4"
        >
            <InputWithActionButton
                autoFocus
                placeholder="Enter Title"
                value={title??null}
                type="text"
                label="Title"
                {...register('title', {
                    required: 'Title is required',
                })}
                error={errors?.title?.message}
            />
            {refType !== TicketTypeEnum.OTHER ? (
                <span className="flex flex-row justify-start gap-2 text-sm font-medium text-[#3E5D66]">
                    About <span className="text-black">{refSubject}</span>
                </span>
            ) : (
                <InputWithActionButton
                    placeholder="Enter About"
                    type="text"
                    label="About"
                    readOnly={refType !== TicketTypeEnum.OTHER}
                    {...register('about', {
                        required: 'About is required',
                    })}
                    value={refId}
                    error={errors?.about?.message}
                />
            )}
            <div className="flex w-full flex-col justify-start">
                <span className="text-sm font-medium text-[#3E5D66]">
                    Enter Your Message
                </span>
                <Textarea
                    {...register('message', {
                        required: 'Message is required',
                    })}
                    rows={10}
                    placeholder="Type your message here."
                />
                {errors?.message?.message && (
                    <span className="text-red-500">
                        {errors?.message?.message}
                    </span>
                )}
            </div>
            <UploadImage label="add images" className='w-full' filesID={setFileIds} />

            <Button
                disabled={createTicket?.isPending}
                type="submit"
                className="float-right h-6 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-2 lg:text-lg"
            >
                Create
            </Button>
        </form>
    )
}
export default CreateTicketForm
