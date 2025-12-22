import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import ContainerPrimary from '../../containers/primary'

interface IBannersMiddle extends WidgetsType<BannerData> {}
export default function BannersMiddle({
    data,
    isMobile,
}: IBannersMiddle & { isMobile: boolean }) {
    const banner1 = data?.find((r) => r.priority === 0)
    const banner2 = data?.find((r) => r.priority === 1)
    const banner3 = data?.find((r) => r.priority === 2)
    const banner4 = data?.find((r) => r.priority === 3)
    const banner5 = data?.find((r) => r.priority === 4)
    return (
        <ContainerPrimary className="hidden aspect-[361/254] grid-flow-col grid-rows-2 gap-3 md:aspect-[1312/556] lg:grid lg:gap-5">
            <ShowStaticBanner
                isMobile={isMobile}
                href={banner1?.data?.href}
                img={banner1?.data?.img?.desktop?.file?.link}
                imgMobile={banner1?.data?.img?.mobile?.file?.link}
                className="col-span-6 row-span-2 max-lg:!px-0 max-md:hidden"
            />

            <ShowStaticBanner
                isMobile={isMobile}
                href={banner2?.data?.href}
                img={banner2?.data?.img?.desktop?.file?.link!}
                imgMobile={banner2?.data?.img?.mobile?.file?.link!}
                className="col-span-6 row-span-1 max-lg:!px-0 md:col-span-4"
            />

            <ShowStaticBanner
                isMobile={isMobile}
                href={banner3?.data?.href}
                img={banner3?.data?.img?.desktop?.file?.link!}
                imgMobile={banner3?.data?.img?.mobile?.file?.link!}
                className="col-span-3 row-span-1 max-lg:!px-0 md:col-span-2"
            />

            <ShowStaticBanner
                isMobile={isMobile}
                href={banner4?.data?.href}
                img={banner4?.data?.img?.desktop?.file?.link!}
                imgMobile={banner4?.data?.img?.mobile?.file?.link!}
                className="col-span-3 row-span-1 max-lg:!px-0 md:col-span-2"
            />

            <ShowStaticBanner
                isMobile={isMobile}
                href={banner5?.data?.href}
                img={banner5?.data?.img?.desktop?.file?.link!}
                imgMobile={banner5?.data?.img?.mobile?.file?.link!}
                className="col-span-6 row-span-2 max-lg:!px-0 md:col-span-2"
            />
        </ContainerPrimary>
    )
}
