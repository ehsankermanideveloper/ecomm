'use client'
import { Input } from '@/components/form/input'
import { Trash } from 'iconsax-react'
import { useEffect, useState } from 'react'
import { type InputPoints } from './type'

export function InputPoints({ label, onChange }: InputPoints) {
    const [value, setValue] = useState<string>()
    const [points, setPoints] = useState<string[]>([])

    const id = label.split(' ').join('-').toLocaleLowerCase()

    const handleAdd = () => {
        if (value && !points?.includes(value)) {
            setPoints((v) => [...v, value])
            setValue('')
        }
    }

    const handleRemove = (index: number) => {
        setPoints(points.filter((_, i) => i != index))
    }
    useEffect(() => {
        if (points.length && onChange) onChange(points)
    }, [points, onChange])

    return (
        <div className="relative">
            <div className="relative">
                <Input
                    label={label}
                    value={value}
                    onChange={(e) => {
                        setValue(e.currentTarget.value)
                    }}
                    onBlur={handleAdd}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleAdd()
                        }
                    }}
                />

                {value?.trim() && (
                    <button
                        type="button"
                        className="absolute bottom-5 end-4 translate-y-1/2 text-lg text-[#292D32]"
                        onClick={handleAdd}
                    >
                        +
                    </button>
                )}
            </div>

            {points?.map((item, index) => (
                <div
                    key={`${id}-${index}`}
                    className="mt-2 flex items-center justify-between"
                >
                    <span className="text-sm font-normal text-black">
                        {item}
                    </span>

                    <button
                        type="button"
                        className="text-[#DF5D54]"
                        onClick={() => handleRemove(index)}
                    >
                        <Trash variant="Outline" size="16" />
                    </button>
                </div>
            ))}
        </div>
    )
}
