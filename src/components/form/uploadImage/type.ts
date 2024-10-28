import { Dispatch, InputHTMLAttributes, SetStateAction } from 'react'

export type FileType = {
    link: string
    id: string
}

export type UploadImage = {
    filesID?: Dispatch<SetStateAction<FileType | FileType[]>>
    label: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>
