'use client'
import { ChangeEvent, useState } from 'react'
import Check from '../icons/check'

type Props = {
    label?: string
    className?: string
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}

export default function FormCheckBox({ label, onChange, className }: Props) {
    const [checked, setChecked] = useState(false)

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setChecked(e.currentTarget.checked)
        onChange && onChange(e)
    }

    return (
        <label className="flex items-center">
            <input
                type="checkbox"
                className="appearance-none forced-colors:appearance-auto"
                checked={checked}
                onChange={handleChange}
            />

            <div
                className={`flex aspect-square w-4 items-center justify-center rounded border ${checked ? 'bg-[#3570DB]' : 'border-[#ddd]'}`}
            >
                {checked && <Check size={11} />}
            </div>

            <span className="ms-2 text-sm font-medium text-[#40444C]">
                {label}
            </span>
        </label>
    )
}
