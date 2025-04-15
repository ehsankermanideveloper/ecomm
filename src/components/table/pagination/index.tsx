import { ArrowBigLeft, ArrowBigRight } from 'lucide-react'
import React from 'react'

interface PaginationProps {
    currentPage: number
    totalItems: number
    itemsPerPage?: number
    onPageChange: (page: number) => void
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalItems,
    itemsPerPage = 10, // Default items per page
    onPageChange,
}) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const pages:number[] = [];

    for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
    }

    const handleClick = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page)
        }
    }

    const ButtonPageNumber = ({ page }: { page: number }) => (
        <button
            onClick={() => handleClick(page)}
            className={`flex aspect-square w-10 items-center justify-center rounded-full text-sm ${
                page === currentPage
                    ? 'bg-gray-300 font-bold text-gray-900'
                    : 'bg-gray-100 text-gray-700'
            }`}
        >
            {page}
        </button>
    )
    if (pages.length === 1) return null
    return (
        <div className="flex w-full flex-row items-center justify-center gap-3">
            <button
                onClick={() => handleClick(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex flex-row items-center rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 disabled:opacity-50"
            >
                <ArrowBigLeft size={20} />
                Previous
            </button>
            <div className="flex flex-row justify-center gap-1">
                {pages.length > 6 ? (
                    <>
                        <ButtonPageNumber page={1} />
                        <ButtonPageNumber page={2} />
                        ...
                        {currentPage > 2 && currentPage < pages.length - 1 && (
                            <>
                                <ButtonPageNumber page={currentPage - 1} />
                                <ButtonPageNumber page={currentPage} />
                                <ButtonPageNumber page={currentPage + 1} />
                                ...
                            </>
                        )}
                        <ButtonPageNumber page={pages.length - 1} />
                        <ButtonPageNumber page={pages.length} />
                    </>
                ) : (
                    <>
                        {pages.map((page) => (
                            <ButtonPageNumber key={page} page={page} />
                        ))}
                    </>
                )}
            </div>
            <button
                onClick={() => handleClick(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex flex-row items-center rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 disabled:opacity-50"
            >
                Next <ArrowBigRight size={20} />
            </button>
        </div>
    )
}

export default Pagination
