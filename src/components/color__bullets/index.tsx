import React from 'react'

type Props = {
    colors: string[]
}
export default function ColorBullets({ colors }: Props) {
    return (
        colors?.length && (
            <div className="absolute start-2 top-2 flex flex-col items-center lg:start-4 lg:top-4">
                {colors?.map(
                    (color, index) =>
                        color !== null &&
                        index < 3 && (
                            <div
                                key={color}
                                className="mt-0.5 aspect-square w-2.5 rounded-full lg:w-3"
                                style={{ backgroundColor: color }}
                            />
                        )
                )}
                {colors?.length > 3 && '+'}
            </div>
        )
    )
}
