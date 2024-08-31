import React from 'react'

type Props = {
    params: { test: string }
}

export default function TestPage({ params }: Props) {
    const { test } = params
    return <div>{test}</div>
}
