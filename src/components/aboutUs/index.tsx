'use client'

import {
    Airplane,
    ArrowLeft2,
    ArrowRight2,
    Card,
    I3Dcube,
    Profile,
} from 'iconsax-react'
import ContainerPrimary from '../containers/primary'
import Carousel from '../carousels/carousel'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import Image from '../image'
import HeaderMobile from '../mobileLayout/headerMobile'

const dataCardOffer = [
    {
        title: 'Diverse Selection',
        description:
            'From handcrafted items to vintage finds and everyday essentials, our marketplace features products across various categories, ensuring there’s something for everyone.',
    },
    {
        title: 'Empowering Sellers',
        description:
            'We are committed to empowering small businesses and artisans by providing them with the tools they need to reach a broader audience.',
    },
    {
        title: 'Community Focused',
        description:
            'We are more than just a marketplace; we are a community. We believe in fostering connections between buyers and sellers, encouraging dialogue, and promoting collaboration. ',
    },
    {
        title: 'User Focus',
        description:
            'Your satisfaction is our priority. Our user-friendly platform, secure payment options, and responsive customer service are designed to make your shopping experience seamless and enjoyable.',
    },
]

const dataCardValues = [
    {
        icon: <Airplane variant="Bold" size={48} />,
        title: 'Fully integrated',
        description:
            'We get insulted by others, lose trust for those We get back freezes',
    },
    {
        icon: <Card variant="Bold" size={48} />,
        title: 'Payments functionality',
        description:
            'We get insulted by others, lose trust for those We get back freezes',
    },
    {
        icon: <I3Dcube variant="Bold" size={48} />,
        title: 'Prebuilt components',
        description:
            'We get insulted by others, lose trust for those We get back freezes',
    },
    {
        icon: <Profile variant="Bold" size={48} />,
        title: 'Improved platform',
        description:
            'We get insulted by others, lose trust for those We get back freezes',
    },
]

const dataSlide = [
    {
        image: '/images/icons/user.svg',
        name: 'Adam Samson',
        description:
            'It is long established fact that reader will distract by the readable content a page when looking atten layout. The point of using and that it has a normal distribution of letters',
    },
    {
        image: '/images/icons/user.svg',
        name: 'Adam Samson',
        description:
            'It is long established fact that reader will distract by the readable content a page when looking atten layout. The point of using and that it has a normal distribution of letters',
    },
]
export default function AboutUs() {
    return (
        <>
            <HeaderMobile title="About Us" className="lg:hidden" />
            <ContainerPrimary className="flex flex-col gap-16 py-20">
                <div className="flex flex-col items-center gap-5">
                    <h2 className="text-5xl font-bold text-primary-600">
                        About E-com!
                    </h2>

                    <p className="text-xl text-grayscale-950">
                        We’re constantly trying to express ourselves and
                        actualize our dreams.
                    </p>
                </div>

                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-2xl font-bold text-grayscale-950">
                            Welcome to E-Com!
                        </h3>
                        <p className="text-lg font-medium text-grayscale-950">
                            At E-Comme, we believe that shopping should be a
                            delightful experience, connecting you with unique
                            products and passionate sellers from around the
                            world. Founded in [Year], our mission is to create a
                            vibrant online marketplace that offers not just a
                            wide selection of items, but also a platform for
                            artisans, creators, and small businesses to thrive.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-2xl font-bold text-grayscale-950">
                            Our Vision
                        </h3>
                        <p className="text-lg font-medium text-grayscale-950">
                            We envision a world where consumers have access to a
                            diverse range of products that reflect their values
                            and tastes. Our goal is to make it easy for you to
                            discover and purchase high-quality goods while
                            supporting independent sellers and sustainable
                            practices.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-10">
                    <div className="flex flex-col items-center gap-4">
                        <h2 className="text-5xl font-bold text-black">
                            What We Offer
                        </h2>
                        <p className="text-xl text-grayscale-950">
                            We’re constantly trying to express ourselves and
                            actualize our dreams.
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-4">
                        {dataCardOffer?.map((item, index) => (
                            <div
                                key={`offer-item-${index}`}
                                className="flex flex-col gap-4 rounded-2xl bg-primary-600 p-5 font-medium text-white"
                                style={{
                                    boxShadow: '0px 4px 16px 0px #0000001F',
                                }}
                            >
                                <h4 className="text-2xl font-bold">
                                    {item?.title}
                                </h4>
                                <p>{item?.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-10">
                    <div className="flex flex-col items-center gap-4">
                        <h2 className="text-5xl font-bold text-black">
                            Our Values
                        </h2>
                        <p className="text-xl text-grayscale-950">
                            We’re constantly trying to express ourselves and
                            actualize our dreams.
                        </p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-4">
                        {dataCardValues?.map((item, index) => (
                            <div
                                key={`info-item-${index}`}
                                className="flex flex-col gap-4 p-5 font-medium"
                            >
                                <span className="text-primary-600">
                                    {item?.icon}
                                </span>
                                <h4 className="text-xl font-bold">
                                    {item?.title}
                                </h4>
                                <p>{item?.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-2xl font-bold text-grayscale-950">
                            Join Us
                        </h3>
                        <p className="text-lg font-medium text-grayscale-950">
                            We invite you to explore our marketplace, discover
                            new favorites, and support the talented sellers
                            behind each product. Whether you’re looking for a
                            one-of-a-kind gift, home décor, or the latest
                            trends, we are here to help you find exactly what
                            you need.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <p className="text-lg font-medium text-grayscale-950">
                            Thank you for being a part of the [Your Marketplace
                            Name] family. Together, let’s celebrate creativity,
                            craftsmanship, and community!
                        </p>

                        <p className="text-lg font-medium text-grayscale-950">
                            For any inquiries, feel free to contact us at
                            [contact information]. Follow us on [social media
                            links] to stay updated on new arrivals, promotions,
                            and more.
                        </p>

                        <p className="text-lg font-medium text-grayscale-950">
                            Happy shopping!
                        </p>
                    </div>
                </div>
            </ContainerPrimary>

            <div className="mb-20 flex bg-[#EEEAFC] py-16 lg:gap-10 2xl:gap-20">
                {/* <div className="hidden h-[28rem] w-[33rem] flex-1 bg-gray-50/50 lg:flex"></div> */}
                <Image
                    src={'/images/about-us.png'}
                    alt=""
                    width={518}
                    height={439}
                    className="hidden lg:block"
                />

                <div className="relative flex flex-1 flex-col">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            nextEl: `#about-next`,
                            prevEl: `#about-prev`,
                        }}
                        slidesPerView={1}
                        className="max-w-sm flex-1 md:max-w-xl lg:max-w-lg 2xl:max-w-6xl"
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                    >
                        {dataSlide?.map((item, index) => (
                            <SwiperSlide key={`slide-${index}`}>
                                <div className="relative flex h-full flex-col justify-center gap-10 px-5 lg:px-0">
                                    <Image
                                        src={item?.image}
                                        className="aspect-square w-40 rounded-full"
                                        alt=""
                                        width={500}
                                        height={500}
                                    />

                                    <p className="md:max-w-[44rem]">
                                        {item?.description}
                                    </p>

                                    <p className="text-3xl font-semibold">
                                        {item?.name}
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div
                        className={
                            'mt-10 flex w-80 gap-5 self-end bg-primary-700 py-2 lg:mt-0'
                        }
                    >
                        <button
                            type="button"
                            id={'about-prev'}
                            className="ms-10 flex aspect-square w-10 items-center justify-center rounded-full border border-white text-white"
                            aria-label="preview slide"
                        >
                            <ArrowLeft2 size="1.5rem" />
                        </button>
                        <button
                            type="button"
                            aria-label="next slide"
                            id={'about-next'}
                            className="me-auto flex aspect-square w-10 items-center justify-center rounded-full border border-white text-white"
                        >
                            <ArrowRight2 size="1.5rem" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
