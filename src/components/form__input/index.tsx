import React, { InputHTMLAttributes } from 'react'

type Props = {
    label: string
} & InputHTMLAttributes<HTMLInputElement>

export default function FormInput({ label, ...rest }: Props) {
    const id = label.split(' ').join('-').toLocaleLowerCase()
    return (
        <div className="relative flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-[#3E5D66]">
                {label}
            </label>
            <input
                id={id}
                className="h-10 w-full rounded-lg border border-[#ACC6CD] px-4 font-normal text-[#5F8D98] focus-within:outline-none"
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />
        </div>
    )
}
