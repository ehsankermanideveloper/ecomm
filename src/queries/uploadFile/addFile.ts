export type UploadType = {
    link: string
    id: string
    mimeType: string
    size: number | string
    name: string
}

type Response<T> = {
    success: true | false
    result: T
    pagination: {
        total: number
        currentPage: number
    }
    error?: {
        code: number
        httpCode: number
        message: string
    }
    snackbar?: {
        type: string
        message: string
    }
}

import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { useState } from 'react'

export const addFile = async (
    formData: FormData
): Promise<Response<UploadType>> => {
    return (
        await fetchWithAuth('/v1/storages/upload-file', {
            method: 'POST',
            body: formData,
        })
    ).json()
}

export const useUploadFile = () => {
    const [selectedFile] = useState<File | null>(null)

    const [files, setFiles] = useState<UploadType[]>([])

    const upload = useMutation({
        mutationFn: addFile,
        onSuccess: (res) => {
            if (res.success && selectedFile)
                setFiles((prevFiles) => [
                    ...prevFiles,
                    {
                        link: res.result.link,
                        id: res.result.id,
                        name: selectedFile.name,
                        size: selectedFile.size,
                        mimeType: selectedFile.type,
                    },
                ])
        },
    })

    return { files, upload }
}

export default addFile
