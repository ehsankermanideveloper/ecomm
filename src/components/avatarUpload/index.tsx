import Modal2 from '@/components/modals/modal2'
import { Camera, User } from 'iconsax-react'
import type { FC } from 'react'
import AvatarModal from './AvatarModal'
import { UploadType } from '@/queries/uploadFile/addFile'
import Image from 'next/image'

interface AvatarUploadProps {
    onFileSelect?: (file: UploadType) => void
    url?: string
}

const AvatarUpload: FC<AvatarUploadProps> = ({
    onFileSelect = () => {},
    url,
}) => {
    return (
        <div className="relative">
            <Modal2
                className="h-full w-full overflow-hidden lg:h-fit lg:w-fit"
                trigger={
                    <button
                        type="button"
                        className="border-grayscbg-grayscale-200 relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-grayscale-100 transition-colors hover:border-primary-300"
                    >
                        {url ? (
                            <Image
                                src={url}
                                alt="Avatar"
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
                component={(props) => (
                    <AvatarModal
                        onClose={props.handleClose}
                        url={url}
                        onFileSelect={(data) => {
                            onFileSelect(data)
                            props.handleClose()
                        }}
                    />
                )}
            />

            <div className="border-grayscbg-grayscale-200 absolute bottom-0 right-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border bg-white">
                <Camera size={16} />
            </div>
        </div>
    )
}

export default AvatarUpload
