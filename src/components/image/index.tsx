import Image, { ImageProps } from 'next/image'

type ImagePropsType = ImageProps & {
    h_?: number
    w_?: number
}

function pathLooksLikeSvg(url: string): boolean {
    const pathOnly = url.split('?')[0]?.split('#')[0] ?? ''
    return pathOnly.toLowerCase().endsWith('.svg')
}

export default function CustomImage({
    src,
    h_ = 200,
    w_ = 200,
    unoptimized: unoptimizedProp,
    ...props
}: ImagePropsType) {
    const isSvg = typeof src === 'string' && pathLooksLikeSvg(src)
    const unoptimized = Boolean(unoptimizedProp || isSvg)

    const skipResize =
        unoptimized ||
        isSvg ||
        (typeof src === 'string' && src.includes('x-oss-process'))
    const q = skipResize
        ? ''
        : `&x-oss-process=image%2Fresize&h_=${h_}&w_=${w_}`

    let resolvedSrc: ImageProps['src']
    if (!src) {
        resolvedSrc = '/images/placeholder.webp'
    } else if (typeof src !== 'string') {
        resolvedSrc = src
    } else if (!q) {
        resolvedSrc = src
    } else {
        resolvedSrc = src.includes('?')
            ? `${src}${q}`
            : `${src}?${q.slice(1)}`
    }

    return (
        <Image
            src={resolvedSrc}
            priority={false}
            {...props}
            unoptimized={unoptimized}
            alt={props?.alt ?? ''}
        />
    )
}
