import React from 'react'
import { getLocale } from 'next-intl/server'
import WidthPrimary from '@/components/width__primary'
import WidthProduct from '@/components/width__product'
import SliderProduct from '@/components/slider__product'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import Sellers from '@/components/product/sellers'
import CarouselSimilarProducts from '@/components/carousel__similar-products'
import CarouselTrendingProducts from '@/components/carousel__trending-products'
import CustomerRatings from '@/components/product/customerRatings'
import CarouselProductCustomerImages from '@/components/carousel__product-customer-images'
import CompareReviews from '@/components/compare__reviews'
import AllReviews from '@/components/product/allReviews'
import Breadcrumb from '@/components/breadcrumb'

const dataSpecification = [
    { name: 'length', value: 'short' },
    {
        name: 'Product code',
        value: 'IQ4497',
    },
    {
        name: 'Sleeve Length',
        value: 'Short sleeve',
    },
    {
        name: 'Concept',
        value: 'EVERYDAY FASHION',
    },
    { name: 'Fit', value: 'Loose fit' },
    {
        name: 'Description',
        value: 'Black, Solid-color',
    },
    { name: 'Imported', value: 'Yes' },
    { name: 'Material', value: 'Jersey' },
]

export default function Product(props) {
    const { params } = props
    const locale = getLocale()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <>
            <div className="m-auto w-full max-w-[1312px] py-10 text-center">
                <Breadcrumb data={breadcrumbData} />
                {params.slug.map((item) => (
                    <p key={item}>{decodeURI(item)}</p>
                ))}
            </div>
            {/* information */}
            <WidthPrimary className="mt-10 flex gap-5">
                <WidthProduct>
                    <SliderProduct />
                    <p className="mt-10 border-b pb-5 text-[2rem] font-bold leading-tight text-black">
                        About This item
                    </p>

                    <Accordion
                        type="multiple"
                        defaultValue={['item-1', 'item-2']}
                        className="w-full"
                    >
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-bold text-black">
                                Description
                            </AccordionTrigger>
                            <AccordionContent className="text-black">
                                <p>New Arrival</p>
                                <p>
                                    Loose-fit romper in textured jersey. Collar,
                                    buttons at front, and patch chest pockets.
                                    Gently dropped shoulders, elbow-length
                                    sleeves, and an elasticized seam at waist
                                    with removable tie belt.
                                </p>
                                <p>Article number:1236278001</p>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2">
                            <AccordionTrigger className="text-lg font-bold text-black">
                                Specification
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="grid w-full list-disc grid-cols-2 gap-y-2.5 ps-5">
                                    {dataSpecification.map((item, index) => (
                                        <li
                                            className="capitalize"
                                            key={`specification-item-${index}`}
                                        >
                                            <span className="font-semibold">
                                                {item.name}:
                                            </span>
                                            <span>{item.value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    <Sellers />
                </WidthProduct>
                <div className="flex-1 border"></div>
            </WidthPrimary>

            {/* suggestion */}
            <WidthPrimary>
                <CarouselSimilarProducts />
                <CarouselTrendingProducts />
            </WidthPrimary>

            {/* reviews */}
            <WidthPrimary className="mt-10 flex gap-5">
                <WidthProduct>
                    <CustomerRatings />
                    <hr className="mt-10 border-t-2" />

                    <div className="mt-10">
                        <CarouselProductCustomerImages />

                        <CompareReviews />

                        <AllReviews />
                    </div>
                </WidthProduct>

                <div className="flex-1 border"></div>
            </WidthPrimary>
        </>
    )
}
