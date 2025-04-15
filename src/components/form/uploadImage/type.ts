import { Dispatch, InputHTMLAttributes, SetStateAction } from 'react'

export type FileType = {
    link: string
    id: string
}

export type UploadImage = {
    filesID: (ids: FileType[]) => void
    label: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>
