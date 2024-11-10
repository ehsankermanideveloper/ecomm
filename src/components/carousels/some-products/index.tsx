// 'use client'
// import React from 'react'
// import { SwiperSlide } from 'swiper/react'
// import Card from './card'
// import { useParams } from 'next/navigation'
// import Banner from '@/components/banners/banner'
// import ContainerPrimary from '@/components/containers/primary'
// import Carousel from '@/components/carousels/carousel'

// export default function CarouselSomeProducts() {
//     const { locale } = useParams()
//     return (
//         <ContainerPrimary className="mt-10 grid grid-cols-1 gap-5 opacity-30 lg:grid-cols-2">
//             <div className="order-2 lg:order-1">
//                 <Carousel
//                     title="Some Products"
//                     nextID="some-products-nextEl"
//                     prevID="some-products-prevEl"
//                     url="#"
//                     responsive={{
//                         320: {
//                             slidesPerView: 1.8,
//                             spaceBetween: 12,
//                         },
//                         1024: {
//                             slidesPerView: 2,
//                             spaceBetween: 20,
//                         },
//                     }}
//                 >
//                     {data.map((item, index) => (
//                         <SwiperSlide key={`spargin-saving-${index}`}>
//                             <Card {...item} locale={locale} />
//                         </SwiperSlide>
//                     ))}
//                 </Carousel>
//             </div>

//             <div className="relative order-1 lg:order-2 lg:mt-16">
//                 <Banner
//                     image="/images/landing/banner-3.png"
//                     title-content="Explore world of technology"
//                     classTitle="w-[12ch] text-xl text-base-white"
//                     classBtn="text-base-white"
//                     url="/search?q=test"
//                 />
//             </div>
//         </ContainerPrimary>
//     )
// }
