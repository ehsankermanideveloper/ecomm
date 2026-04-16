import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { UploadImage } from '@/components/form/uploadImage'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import useResponsive from '@/lib/useResponsive'
import {
    TicketTypeEnum,
    useTicketingData,
} from '@/queries/ticketing/useTicketingData'
import { useTranslations } from 'next-intl'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface CreateTicketFormProps {
    handleClose?: () => void
    title?: string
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
    const t = useTranslations()
    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()
    const { isDesktop } = useResponsive()
    const { createTicket } = useTicketingData()
    const [fileIds, setFileIds] = useState<{ id: string; link: string }[]>([])
    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        createTicket.mutate({
            fileIds: fileIds?.map((file) => file?.id),
            message: data?.message,
            refId,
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
            className="flex w-full flex-col items-start gap-4 overflow-y-auto pb-6"
        >
           

            <InputWithActionButton
                autoFocus
                placeholder={t('title-placeholder')}
                defaultValue={title}
                type="text"
                label={t('title')}
                {...register('title', {
                    required: t('Title-is-required'),
                })}
                error={errors?.title?.message}
            />
            {refType !== TicketTypeEnum.OTHER ? (
                <span className="flex flex-row justify-start gap-2 text-sm font-medium text-[#3E5D66]">
                    {t('subject')}{' '}
                    <span className="text-black">{refSubject}</span>
                </span>
            ) : (
                <InputWithActionButton
                    placeholder={t('about-placeholder')}
                    type="text"
                    label={t('subject')}
                    readOnly={refType !== TicketTypeEnum.OTHER}
                    {...register('about', {
                        required: 'About is required',
                    })}
                    defaultValue={refId}
                    error={errors?.about?.message}
                />
            )}
            <div className="flex w-full flex-col justify-start">
                <span className="text-sm font-medium text-[#3E5D66]">
                    {t('message-title')}
                </span>
                <Textarea
                    {...register('message', {
                        required: t('Message-is-required'),
                    })}
                    rows={isDesktop ? 10 : 5}
                    placeholder={t('message-placeholder')}
                    className="resize-none"
                />
                {errors?.message?.message && (
                    <span className="text-red-500">
                        {errors?.message?.message}
                    </span>
                )}
            </div>
            <UploadImage
                label={t('upload-title-3')}
                className="w-full"
                filesID={setFileIds}
            />

            <Button
                disabled={createTicket?.isPending}
                type="submit"
                className="float-right mt-auto h-6 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-2 lg:text-lg"
            >
                {t('create')}
            </Button>
        </form>
    )
}
export default CreateTicketForm
