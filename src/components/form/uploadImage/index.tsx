'use client'
import Image from '@/components/image'
import addFile from '@/queries/uploadFile/addFile'
import deleteFile from '@/queries/uploadFile/deleteFile'
import { useMutation } from '@tanstack/react-query'
import { ExportCurve } from 'iconsax-react'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { FileType, type UploadImage } from './type'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'

export function UploadImage({
    filesID,
    className,
    label,
    ...rest
}: UploadImage) {
    const t = useTranslations()
    const id = label.split(' ').join('-').toLocaleLowerCase()

    const inputRef = useRef<HTMLInputElement | null>(null)

    const [images, setImages] = useState<FileType[]>([])

    // add image
    const addFileMutation = useMutation({
        mutationKey: ['add-image-file'],
        mutationFn: addFile,
        onSuccess: (res) => {
            if (res.success)
                setImages((img) => [
                    ...img,
                    { link: res.result.link, id: res.result.id },
                ])
        },
    })

    // delete image
    const deleteFileMutation = useMutation({
        mutationKey: ['delete-image-file'],
        mutationFn: deleteFile,
        onSuccess: (res) => {
            if (res.success) {
            } else {
                alert('This action not work, Please not try!')
            }
        },
    })

    const uploadHandle = () => inputRef?.current?.click()

    const deleteHandle = (imageId: string) => {
        setImages(oldData=>oldData.filter(img=>img?.id!==imageId))
        // deleteFileMutation.mutateAsync(imageId)
    }

    const changeHandle = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files

        if (file && file.length > 0) {
            const formData = new FormData()

            formData.append('file', file[0])
            formData.append('description', file[0].name)
            formData.append('isPublic', 'true')
            formData.append('storagePath', 'markets')

            addFileMutation.mutateAsync(formData)
        }
    }

    useEffect(() => {
        if (filesID) filesID(images)
    }, [images])

    return (
        <div className={cn('relative flex flex-col gap-1.5', className)}>
            <label htmlFor={id} className="text-sm font-medium text-[#3E5D66]">
                {label}
            </label>

            <button
                type="button"
                className="flex h-24 w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-[#ACC6CD] font-normal text-[#5F8D98]"
                onClick={uploadHandle}
            >
                <ExportCurve variant="Outline" size="2rem" />
                <p>{t('upload-title-2')}</p>
            </button>

            {/* hidden element */}
            <input
                id={id}
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={changeHandle}
                accept="image/*"
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />

            {images && (
                <div className="flex flex-wrap gap-1.5">
                    {images?.map((image) => (
                        <div
                            key={image.id}
                            className="relative aspect-square w-14 rounded-lg border border-border-primary"
                        >
                            <Button
                            variant="ghost"
                                className="absolute p-0 end-1 top-0.5 flex h-4 w-4 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-border-primary bg-white"
                                onClick={() => deleteHandle(image?.id)}
                            >
                                -
                            </Button>
                            <Image
                                src={image.link}
                                priority={false}
                                alt=""
                                width={300}
                                height={300}
                                className="h-full w-full rounded-lg"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
