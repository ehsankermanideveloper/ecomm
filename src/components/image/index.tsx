import Image, { ImageProps } from 'next/image'

type ImagePropsType = ImageProps & {
    h_?: number
    w_?: number
}

export default function CustomImage({
    src,
    alt,
    width,
    height,
    h_ = 200,
    w_ = 200,
    ...props
}: ImagePropsType) {
    return (
        <Image
            src={
                src
                    ? `${src}&x-oss-process=image%2Fresize&h_=${h_}&w_=${w_}`
                    : '/images/placeholder.webp'
            }
            priority={false}
            alt={alt}
            width={width}
            height={height}
            {...props}
        />
    )
}
