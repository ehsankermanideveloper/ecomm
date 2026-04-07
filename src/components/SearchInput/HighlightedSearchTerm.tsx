'use client'

import { type FC } from 'react'

export type HighlightedSearchTermProps = {
    term: string
    className?: string
}

const HighlightedSearchTerm: FC<HighlightedSearchTermProps> = ({
    term,
    className = '',
}) => (
    <span className={`font-bold text-primary-600 ${className}`.trim()}>
        «{term}»
    </span>
)

export default HighlightedSearchTerm
