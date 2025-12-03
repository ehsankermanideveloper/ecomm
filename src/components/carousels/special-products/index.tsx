import CarouselProducts from '../products'

const apiUrl = process.env.NEXT_PUBLIC_API_URL
export default async function SpecialProducts() {
    const data = await fetch(`${apiUrl}/v1/market/special-offers`).then((r) =>
        r.json()
    )

    const carouselData = data?.result

    if (carouselData?.data?.length === 0) return

    return (
        <CarouselProducts
            title={carouselData?.title}
            subTitle={carouselData?.description}
            viewAll={carouselData?.viewAll}
            data={carouselData?.data}
        />
    )
}
