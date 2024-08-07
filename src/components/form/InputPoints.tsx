'use client'
import { Trash } from 'iconsax-react'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Input } from './Input'

type Props = {
    label: string
    data?: Dispatch<SetStateAction<string[]>>
}
export function InputPoints({ label, data }: Props) {
    const [value, setValue] = useState<string>()
    const [points, setPoints] = useState<string[]>([])

    const id = label.split(' ').join('-').toLocaleLowerCase()

    const handleAdd = () => {
        if (value) {
            setPoints((v) => [...v, value])
            setValue('')
        }
    }

    const handleRemove = (index: number) => {
        setPoints(points.filter((_, i) => i != index))
    }

    useEffect(() => {
        if (points.length) data(points)
    }, [points])

    return (
        <div className="relative">
            <div className="relative">
                <Input
                    label={label}
                    value={value}
                    onChange={(e) => {
                        setValue(e.currentTarget.value)
                    }}
                />

                <button
                    type="button"
                    className="absolute bottom-5 end-4 translate-y-1/2 text-lg text-[#292D32]"
                    onClick={handleAdd}
                >
                    +
                </button>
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
                        <Trash variant="Outline" size={20} />
                    </button>
                </div>
            ))}
        </div>
    )
}
