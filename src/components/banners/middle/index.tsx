import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import ContainerPrimary from '../../containers/primary'

interface IBannersMiddle extends WidgetsType<BannerData> {}
export default function BannersMiddle({ data }: IBannersMiddle) {
    const banner1 = data?.find((r) => r.priority === 0)
    const banner2 = data?.find((r) => r.priority === 1)
    const banner3 = data?.find((r) => r.priority === 2)
    const banner4 = data?.find((r) => r.priority === 3)
    const banner5 = data?.find((r) => r.priority === 4)
    return (
        <>
            <ContainerPrimary className="hidden aspect-[361/254] grid-flow-col grid-rows-2 gap-3 md:aspect-[1312/556] lg:grid lg:gap-5">
                <ShowStaticBanner
                    href={banner1?.data?.href}
                    img={banner1?.data?.img?.desktop?.file?.link}
                    imgMobile={banner1?.data?.img?.mobile?.file?.link}
                    className="col-span-6 row-span-2 max-lg:!px-0 max-md:hidden"
                />

                <ShowStaticBanner
                    href={banner2?.data?.href}
                    img={banner2?.data?.img?.desktop?.file?.link!}
                    imgMobile={banner2?.data?.img?.mobile?.file?.link!}
                    className="col-span-6 row-span-1 max-lg:!px-0 md:col-span-4"
                />

                <ShowStaticBanner
                    href={banner3?.data?.href}
                    img={banner3?.data?.img?.desktop?.file?.link!}
                    imgMobile={banner3?.data?.img?.mobile?.file?.link!}
                    className="col-span-3 row-span-1 max-lg:!px-0 md:col-span-2"
                />

                <ShowStaticBanner
                    href={banner4?.data?.href}
                    img={banner4?.data?.img?.desktop?.file?.link!}
                    imgMobile={banner4?.data?.img?.mobile?.file?.link!}
                    className="col-span-3 row-span-1 max-lg:!px-0 md:col-span-2"
                />

                <ShowStaticBanner
                    href={banner5?.data?.href}
                    img={banner5?.data?.img?.desktop?.file?.link!}
                    imgMobile={banner5?.data?.img?.mobile?.file?.link!}
                    className="col-span-6 row-span-2 max-lg:!px-0 md:col-span-2"
                />
            </ContainerPrimary>
            <ContainerPrimary className="grid grid-cols-12 gap-3 lg:hidden lg:gap-5">
                <ShowStaticBanner
                    href={banner1?.data?.href}
                    img={banner1?.data?.img?.desktop?.file?.link}
                    imgMobile={banner1?.data?.img?.mobile?.file?.link}
                    className="col-span-4 max-lg:!px-0 max-md:hidden"
                />
                <div className="col-span-6 grid h-full w-full grid-cols-6 gap-2 lg:col-span-4 lg:gap-4">
                    <ShowStaticBanner
                        href={banner2?.data?.href}
                        img={banner2?.data?.img?.desktop?.file?.link!}
                        imgMobile={banner2?.data?.img?.mobile?.file?.link!}
                        className="col-span-6 h-auto w-full max-lg:!px-0 md:col-span-4"
                    />
                    <ShowStaticBanner
                        href={banner3?.data?.href}
                        img={banner3?.data?.img?.desktop?.file?.link!}
                        imgMobile={banner3?.data?.img?.mobile?.file?.link!}
                        className="col-span-3 h-auto w-full max-lg:!px-0 md:col-span-2"
                    />

                    <ShowStaticBanner
                        href={banner4?.data?.href}
                        img={banner4?.data?.img?.desktop?.file?.link!}
                        imgMobile={banner4?.data?.img?.mobile?.file?.link!}
                        className="col-span-3 h-auto w-full max-lg:!px-0 md:col-span-2"
                    />
                </div>

                <ShowStaticBanner
                    href={banner5?.data?.href}
                    img={banner5?.data?.img?.desktop?.file?.link!}
                    imgMobile={banner5?.data?.img?.mobile?.file?.link!}
                    className="col-span-6 max-lg:!px-0 md:col-span-2 lg:col-span-4"
                />
            </ContainerPrimary>
        </>
    )
}
