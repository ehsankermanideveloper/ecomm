import Image, { ImageProps } from 'next/image'

const shimmer = (w: number | `${number}`, h: number | `${number}`) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#EDF0F2" offset="20%" />
      <stop stop-color="#CBCBCB" offset="50%" />
      <stop stop-color="#EDF0F2" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#EDF0F2" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`

const toBase64 = (str: string) =>
    typeof window === 'undefined'
        ? Buffer.from(str).toString('base64')
        : window.btoa(str)

export default function ({ src, alt, width=200, height=200, ...props }: ImageProps) {
    return (
        <Image
            src={`${src}&x-oss-process=image%2Fresize&h_=${width}&w_=${height}`}
            priority={false}
            alt={alt}
            width={width }
            height={height }
            placeholder={`data:image/svg+xml;base64,${toBase64(shimmer(width ?? '100', height ?? '100'))}`}
            {...props}
        />
    )
}
