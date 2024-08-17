import React from 'react'
import ContainerPrimary from '../../containers/primary'
import ButtonShop from '../../ui/button.shop'

export default function BannersBottom() {
    return (
        <ContainerPrimary className="mt-10">
            <div
                className="relative flex h-60 items-center justify-end overflow-hidden rounded-[1.25rem] bg-cover bg-center bg-no-repeat lg:h-96"
                style={{
                    backgroundImage: `url(/images/landing/banner-9.png)`,
                    backgroundPositionX: '30%',
                    backgroundPositionY: 'center',
                }}
            >
                <div className="relative flex flex-col items-center justify-center gap-4 lg:flex-row lg:p-5">
                    <div className="flex w-48 flex-col gap-3 lg:w-[26.25rem] lg:gap-5">
                        <p className="text-base font-black leading-tight text-black lg:text-[2rem]">
                            Revitalize Your Routine: MegaSkincare Sale
                            Extravaganza
                        </p>
                        <ButtonShop url="#" />
                        <p className="hidden text-base font-medium text-[#666465] lg:block">
                            Radiant Savings Await! Elevate Your Skincare
                            Routine. Exclusive Sale on Premium Products. Unlock
                            Your Natural Glow Today!
                        </p>
                    </div>
                    <div className="relative h-auto w-36 lg:w-72">
                        <img src="/images/landing/banner-9-1.png" alt="" />
                    </div>
                </div>
            </div>
        </ContainerPrimary>
    )
}
