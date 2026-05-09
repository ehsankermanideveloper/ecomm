'use client'
import Image from '@/components/image'
import addFile from '@/queries/uploadFile/addFile'
import deleteFile from '@/queries/uploadFile/deleteFile'
import { DocumentUpload } from 'iconsax-react'
import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react'
import { FileType, type UploadImage } from './type'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'

export function UploadImage({
    filesID,
    className,
    label,
    maxImages = 5,
    accept = 'image/*',
    onFileSelect,
    ...rest
}: UploadImage & {
    onFileSelect?: (
        file: File | null,
        result?: { id: string; link: string }
    ) => void
}) {
    const t = useTranslations()
    const id = label.split(' ').join('-').toLocaleLowerCase()

    const inputRef = useRef<HTMLInputElement | null>(null)

    const [images, setImages] = useState<FileType[]>([])

    // add image
    const addFileMutation = useMutation({
        mutationKey: ['add-image-file'],
        mutationFn: addFile,
        onSuccess: (res) => {
            if (res.success) {
                const newFile = { link: res.result.link, id: res.result.id }
                setImages((img) => [...img, newFile])
                // Call onFileSelect with both the File object and server response
                onFileSelect?.(selectedFile, newFile)
            }
        },
    })

    // delete image
    const deleteFileMutation = useMutation({
        mutationKey: ['delete-image-file'],
        mutationFn: deleteFile,
    })

    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    const uploadHandle = () => {
        if (images.length >= maxImages) {
            alert(`Maximum ${maxImages} images allowed`)
            return
        }
        inputRef?.current?.click()
    }

    const deleteHandle = (imageId: string) => {
        setImages((oldData) => oldData.filter((img) => img?.id !== imageId))
        deleteFileMutation.mutateAsync(imageId).catch(() => {})
    }

    const changeHandle = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e?.target?.files
        if (file && file.length > 0) {
            if (images.length >= maxImages) {
                alert(`Maximum ${maxImages} images allowed`)
                return
            }

            setSelectedFile(file[0])

            const formData = new FormData()
            formData.append('file', file[0])
            formData.append('description', file[0].name)
            formData.append('isPublic', 'true')
            formData.append('storagePath', 'markets')

            addFileMutation.mutate(formData)
        }
    }

    const handleDrop = (e: DragEvent<HTMLButtonElement>) => {
        e.preventDefault()
        const files = e.dataTransfer.files
        if (files && files.length > 0) {
            if (images.length >= maxImages) {
                alert(`Maximum ${maxImages} images allowed`)
                return
            }

            setSelectedFile(files[0])

            const formData = new FormData()
            formData.append('file', files[0])
            formData.append('description', files[0].name)
            formData.append('isPublic', 'true')
            formData.append('storagePath', 'markets')

            addFileMutation.mutate(formData)
        }
    }

    useEffect(() => {
        if (filesID) filesID(images)
    }, [images, filesID])

    return (
        <div className={cn('relative flex flex-col gap-1.5', className)}>
            <label
                htmlFor={id}
                className="text-sm font-semibold text-grayscale-950"
            >
                {label} ({images.length}/{maxImages})
            </label>

            <button
                type="button"
                disabled={
                    addFileMutation.isPending || images.length >= maxImages
                }
                className="flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border border-grayscale-200 px-6 py-4 font-normal text-grayscale-950 disabled:opacity-50"
                onClick={uploadHandle}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                {addFileMutation.isPending ? (
                    <Loader2 className="h-8 w-8 animate-spin" />
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex size-10 items-center justify-center rounded-lg border border-grayscale-200 text-primary-600">
                            <DocumentUpload size="20" />
                        </div>

                        {images.length >= maxImages ? (
                            <p className="text-sm text-grayscale-950">
                                {`Maximum ${maxImages} images reached`}
                            </p>
                        ) : (
                            <>
                                <p className="text-sm font-semibold text-primary-600">
                                    {t('upload-button')}
                                </p>
                                <p className="text-xs text-grayscale-800">
                                    {t('upload-limits')}
                                </p>
                            </>
                        )}
                    </div>
                )}
            </button>

            {/* hidden element */}
            <input
                id={id}
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={changeHandle}
                accept={accept}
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
                                disabled={deleteFileMutation.isPending}
                                className="absolute end-1 top-0.5 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-primary bg-white p-0 disabled:opacity-50"
                                onClick={() => deleteHandle(image?.id)}
                            >
                                {deleteFileMutation.isPending ? (
                                    <Loader2 className="h-2 w-2 animate-spin" />
                                ) : (
                                    '-'
                                )}
                            </Button>
                             <Image
                   loading="lazy"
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

export default UploadImage
