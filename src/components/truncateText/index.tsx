import React from 'react'

type Props = { text: string; maxLength: number }

export default function TruncateText({ text, maxLength }: Props) {
    if (text?.length > maxLength) {
        return text.slice(0, maxLength) + '...'
    }
    return <>{text}</>
}
