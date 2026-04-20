import { Camera, User } from 'iconsax-react'
import type { FC } from 'react'
import AvatarModal from './AvatarModal'
import { UploadType } from '@/queries/uploadFile/addFile'
import Image from 'next/image'
import ResponsiveModal from '../modals/responsive-modal'
import { useTranslations } from 'next-intl'

interface AvatarUploadProps {
    onFileSelect?: (file: UploadType) => void
    url?: string
}

const AvatarUpload: FC<AvatarUploadProps> = ({
    onFileSelect = () => {},
    url,
}) => {
    const t = useTranslations()
    return (
        <div className="relative">
            <ResponsiveModal
                className="h-full  overflow-hidden lg:h-fit max-w-[500px] w-full"
                modalName={t('profile-image')}
                trigger={
                    <button
                        type="button"
                        className="border-grayscbg-grayscale-200 relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-grayscale-100 transition-colors hover:border-primary-300"
                    >
                        {url ? (
                            <Image
                                src={url}
                                alt={t('avatar')}
                                className="h-full w-full object-cover"
                                width={96}
                                height={96}
                            />
                        ) : (
                            <User
                                size="48"
                                className="text-grayscbg-grayscale-400"
                            />
                        )}
                    </button>
                }
            >
                {(props) => (
                    <AvatarModal
                        onClose={props.handleClose}
                        url={url}
                        onFileSelect={(data) => {
                            onFileSelect(data)
                            props.handleClose()
                        }}
                    />
                )}
            </ResponsiveModal>

            <div className="border-grayscbg-grayscale-200 absolute bottom-0 start-16 flex h-[30px] w-[30px] items-center justify-center rounded-full border bg-white">
                <Camera size={16} />
            </div>
        </div>
    )
}

export default AvatarUpload
