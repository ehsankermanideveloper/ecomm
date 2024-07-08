'use client'
import { ExportCurve } from 'iconsax-react'
import React, {
    InputHTMLAttributes,
    useRef,
    ChangeEvent,
    Dispatch,
    SetStateAction,
} from 'react'

type Props = {
    handleFile?: Dispatch<SetStateAction<File>>
    label: string
} & InputHTMLAttributes<HTMLInputElement>

export default function FormUploadImage({ handleFile, label, ...rest }: Props) {
    const ref = useRef(null)

    const id = label.split(' ').join('-').toLocaleLowerCase()

    const handleClick = () => {
        ref.current.click()
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const fileUploaded = e.target.files[0]
        handleFile(fileUploaded)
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
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />
        </div>
    )
}
