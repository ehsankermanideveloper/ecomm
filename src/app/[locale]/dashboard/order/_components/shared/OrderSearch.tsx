import SearchIcon from '@/components/icons/search'
import React from 'react'

export default function OrderSearch() {
    return (
        <div className="flex h-[2.875rem] w-60 items-center gap-2 rounded-lg border border-grayscale-100 px-4">
            <SearchIcon />
            <input
                type="text"
                className="flex-1 text-sm font-normal text-[#B0B0B0] focus-within:outline-none"
                placeholder="Search Your Order"
            />
        </div>
    )
}
