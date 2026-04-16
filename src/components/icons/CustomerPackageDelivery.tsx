import { cn } from '@/lib/utils'

type Props = {
    size?: number | string
    color?: string
    className?: string
}

export default function CustomerPackageDelivery({
    size,
    color,
    className,
}: Props) {
    const width = size
    const height = Number(width) / 1.25
    return (
        <svg
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn(className)}
            style={{ width, height }}
        >
            <path
                d="M3.33008 16.6695V16.6695C3.33008 14.5976 5.00971 12.918 7.08164 12.918H9.23504"
                stroke="#3C44FF"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill={color ?? 'white'}
            />
            <path
                d="M14.5848 12.5012V15.0023"
                stroke="#3C44FF"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill={color ?? 'white'}
            />
            <path
                d="M17.5018 15.6508C17.5018 15.2926 17.2114 15.0022 16.8532 15.0022H12.3146C11.9564 15.0022 11.666 15.2926 11.666 15.6508"
                stroke="#3C44FF"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill={color ?? 'white'}
            />
            <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12.4997 18.337H16.6681C17.1285 18.337 17.5018 17.9637 17.5018 17.5033V14.5312C17.5017 14.1934 17.4334 13.8591 17.3009 13.5483L17.0691 13.0073C16.938 12.7005 16.6366 12.5014 16.3029 12.5012H12.8648C12.5309 12.5011 12.2291 12.7002 12.0979 13.0073L11.8669 13.5475C11.7344 13.8582 11.6661 14.1926 11.666 14.5304V17.5033C11.666 17.9637 12.0393 18.337 12.4997 18.337Z"
                stroke="#3C44FF"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill={color ?? 'white'}
            />
            <path
                d="M12.5035 4.3685C13.517 5.3818 13.8202 6.9058 13.2718 8.22984C12.7234 9.55389 11.4314 10.4172 9.99832 10.4172C8.56521 10.4172 7.27322 9.55389 6.72484 8.22984C6.17646 6.9058 6.47968 5.3818 7.49311 4.3685C8.15746 3.70394 9.05864 3.33057 9.99832 3.33057C10.938 3.33057 11.8392 3.70394 12.5035 4.3685"
                stroke="#3C44FF"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill={color ?? 'white'}
            />
        </svg>
    )
}
