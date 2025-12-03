interface ProductDescriptionProps {
    description?: { html?: string } | string
}

export default function ProductDescription({
    description,
}: ProductDescriptionProps) {
    const htmlContent =
        typeof description === 'object' && description?.html
            ? description.html
            : null
    const textContent = typeof description === 'string' ? description : null

    return (
        <div className="flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 md:text-lg">
                توضیحات
            </span>
            {htmlContent ? (
                <div
                    className="whitespace-pre-line text-sm text-grayscale-800 md:text-base"
                    dangerouslySetInnerHTML={{
                        __html: htmlContent,
                    }}
                />
            ) : textContent ? (
                <p className="text-sm text-grayscale-800 md:text-base">
                    {textContent}
                </p>
            ) : (
                <p className="text-sm text-grayscale-600">
                    توضیحاتی موجود نیست
                </p>
            )}
        </div>
    )
}
