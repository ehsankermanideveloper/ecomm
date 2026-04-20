import { Button } from '@/components/ui/button'
import { UploadType, useUploadFile } from '@/queries/uploadFile/addFile'
import { Camera, ProfileCircle, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type FC } from 'react'
import { toast } from 'react-toastify'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { TypeOfFile } from '@/queries/uploadImage/type'

interface AvatarModalProps {
    onClose: () => void
    onFileSelect?: (file: UploadType) => void
    url?: string
}

const allowedMimes = [TypeOfFile.png, TypeOfFile.jpeg, TypeOfFile.pdf]

const AvatarModal: FC<AvatarModalProps> = ({
    onClose,
    url,
    onFileSelect = () => {},
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const [selectedImage, setSelectedImage] = useState<string>()
    const [file, setFile] = useState<File | null>(null)

    const fileInputRef = useRef<HTMLInputElement>(null)

    const { upload } = useUploadFile()

    useEffect(() => {
        setSelectedImage(url)
    }, [])

    const checkMimesType = (type: TypeOfFile) => {
        if (allowedMimes?.includes(type)) return true
        toast.error(t('avatarModal-invalid-file-type'))
        return false
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]

        if (file && checkMimesType(file?.type as TypeOfFile)) {
            setFile(file)
            const reader = new FileReader()
            reader.onload = (e) => {
                setSelectedImage(e.target?.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleUpload = async () => {
        if (!file) return toast.error(t('avatarModal-select-file-first'))

        const formData = new FormData()
        formData.append('file', file)
        formData.append('description', 'user avatar')
        formData.append('isPublic', 'true')
        formData.append('storagePath', 'markets')
        upload.mutate(formData)
    }

    useEffect(() => {
        if (upload?.data?.result?.link) {
            setSelectedImage(undefined)
            onFileSelect(upload?.data?.result)
        }
    }, [upload?.data])

    return (
        <div className="flex flex-col gap-6 w-full max-md:h-full">
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />
            {/* Header */}
            {isDesktop && (
                <div className="relative">
                    <div className="relative">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                                <ProfileCircle size={21} />
                            </div>
                        </div>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-grayscale-950">
                        {t('avatarModal-view-profile-image')}
                    </h2>
                </div>
            ) }

            <div
                className="relative mx-auto flex h-fit w-fit cursor-pointer justify-center"
                onClick={() => fileInputRef.current?.click()}
            >
                <div
                    className={cn(
                        'flex items-center justify-center overflow-hidden rounded-full border-4 border-gray-200 bg-gray-100',
                        isDesktop
                            ? 'h-[400px] w-[400px]'
                            : 'h-[200px] w-[200px]'
                    )}
                >
                    {selectedImage ? (
                        <img
                            src={selectedImage}
                            alt={t('avatar')}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <User size="120" className="text-gray-400" />
                    )}
                </div>
                <div
                    className={cn(
                        'absolute flex h-[30px] w-[30px] items-center justify-center rounded-full border border-gray-200 bg-white',
                        isDesktop ? 'bottom-10 right-10' : 'bottom-5 right-5'
                    )}
                >
                    <Camera size={32} />
                </div>
            </div>

            {/* Update Button */}
            <div className="flex p-4 md:pb-6 lg:relative max-md:mt-auto">
                <Button
                    loading={upload?.isPending}
                    onClick={handleUpload}
                    variant="secondary"
                    className="w-full lg:w-fit"
                >
                    {t('avatarModal-update-image')}
                </Button>
            </div>
        </div>
    )
}

export default AvatarModal
