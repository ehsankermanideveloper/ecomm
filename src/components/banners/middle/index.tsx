'use client'

import React from 'react'
import ContainerPrimary from '../../containers/primary'
import Banner from '../banner'

export default function BannersMiddle() {
    return (
        <ContainerPrimary className="mt-10 grid columns-12 gap-3 lg:grid-flow-col lg:grid-rows-2 lg:gap-5">
            <Banner
                title-content="Renew your space"
                image="/images/landing/banner-4.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                classTitle="text-xl"
                className="col-span-12 lg:col-span-6 lg:row-span-2"
            />

            <Banner
                title-content="All About Kitchen"
                image="/images/landing/banner-5.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                className="col-span-12 row-span-1 lg:col-span-4"
            />
            <Banner
                title-content="Buy from E-comme + for getting more Sale and stuff"
                classTitle="lg:text-base"
                image="/images/landing/banner-6.png"
                classBtn="lg:text-xs"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                classContent="w-[13ch] text-white lg:inset-x-6"
                className="col-span-6 row-span-1 lg:col-span-2"
            />
            <Banner
                title-content="Kids Love it"
                classTitle="lg:text-base"
                classBtn="lg:text-xs"
                classContent="lg:inset-x-6"
                image="/images/landing/banner-7.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                className="col-span-6 row-span-1 lg:col-span-2"
            />

            <Banner
                title-content="Take care of your skin"
                image="/images/landing/banner-8.png"
                url="/search/ec-1725005389608-Philosophy-and-Psychology-Books"
                className="col-span-12 row-span-2 aspect-square overflow-hidden rounded-2xl lg:col-span-2 lg:aspect-auto"
                classContent="text-end lg:text-start text-base-white"
                classImage="-mt-40 w-full lg:mt-0"
            />
        </ContainerPrimary>
    )
}
