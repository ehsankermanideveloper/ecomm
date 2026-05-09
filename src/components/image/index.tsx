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
    const q = props.unoptimized
        ? ''
        : `&x-oss-process=image%2Fresize&h_=${h_}&w_=${w_}`
    return (
        <Image
            loading="lazy"
            src={src ? `${src}` : '/images/placeholder.webp'}
            priority={false}
            {...props}
            alt={props?.alt ?? ''}
        />
    )
}
