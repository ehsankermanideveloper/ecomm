interface HighlightsProps {
    highlights: string[]
}

export default function Highlights({ highlights }: HighlightsProps) {
    if (!highlights || highlights.length === 0) return null

    return (
        <div className="flex flex-col gap-3">
            <span className="text-base font-bold text-grayscale-950 md:text-lg">
                نکات برجسته
            </span>
            <ul className="list-disc space-y-3 ps-5">
                {highlights.slice(0, 5).map((item, index) => (
                    <li
                        key={index}
                        className="text-sm text-grayscale-800 md:text-base"
                    >
                        {item}
                    </li>
                ))}
            </ul>
            {highlights.length > 5 && (
                <span className="text-sm text-grayscale-600">
                    و {highlights.length - 5} نکته دیگر...
                </span>
            )}
        </div>
    )
}
