import Image, { ImageProps } from 'next/image'

type ImagePropsType = ImageProps & {
    h_?: number
    w_?: number
}

export default function CustomImage({
    src,
    h_ = 200,
    w_ = 200,
    ...props
}: ImagePropsType) {
    // Check if src is a blob URL or data URL - don't add OSS parameters
    const isLocalUrl =
        typeof src === 'string' &&
        (src.startsWith('blob:') || src.startsWith('data:'))

    const imageSrc = src
        ? isLocalUrl
            ? src
            : `${src}&x-oss-process=image%2Fresize&h_=${h_}&w_=${w_}`
        : '/images/placeholder.webp'

    return (
        <Image
            src={imageSrc}
            priority={false}
            unoptimized={isLocalUrl}
            {...props}
            alt=''
        />
    )
}
