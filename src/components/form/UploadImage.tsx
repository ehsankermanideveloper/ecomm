'use client'
import api from '@/lib/api'
import { getSession } from '@/utils/session'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ExportCurve } from 'iconsax-react'
import React, {
    InputHTMLAttributes,
    useRef,
    ChangeEvent,
    Dispatch,
    SetStateAction,
    useState,
    useEffect,
} from 'react'

type Props = {
    filesID?: Dispatch<SetStateAction<string[]>>
    label: string
} & InputHTMLAttributes<HTMLInputElement>

const addData = async (formData: FormData) => {
    const { accessToken } =await getSession()
    return await api('/storages/upload-file', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
    })
}

export function UploadImage({ filesID, label, ...rest }: Props) {
    const queryClient = useQueryClient()

    const ref = useRef(null)

    const [files, setFiles] = useState<any>()

    const addFileMutation = useMutation({
        mutationKey: ['add-image-file'],
        mutationFn: addData,
        onSuccess: (res) => {
            console.log(res)
            alert('success!')
            // queryClient.invalidateQueries({ queryKey: ['get-image-file'] })
        },
    })

    const [images, setImages] = useState([])

    const id = label.split(' ').join('-').toLocaleLowerCase()

    const handleClick = () => {
        ref.current.click()
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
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

    return (
        <div className="relative flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-[#3E5D66]">
                {label}
            </label>

            <button
                type="button"
                className="flex h-24 w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-[#ACC6CD] font-normal text-[#5F8D98]"
                onClick={handleClick}
            >
                <ExportCurve variant="Outline" size={32} />
                <p>Upload image (JPG, PNG)</p>
            </button>

            <input
                id={id}
                ref={ref}
                type="file"
                className="hidden"
                onChange={handleChange}
                accept="image/*"
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />
            {false && (
                <div className="flex flex-wrap gap-1.5">
                    {images.map((fileObject, index) => (
                        <div
                            key={index}
                            className="relative aspect-square w-14 rounded-lg border border-border-primary"
                        >
                            <button className="absolute end-1 top-0.5 flex h-4 w-4 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-border-primary bg-white">
                                -
                            </button>
                            <img
                                src={fileObject.preview}
                                alt={`Preview ${index + 1}`}
                                className="h-full w-full rounded-lg"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
