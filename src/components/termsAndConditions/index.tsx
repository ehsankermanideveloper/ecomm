'use client'
import ContainerPrimary from '@/components/containers/primary'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import Modal2 from '@/components/modals/modal2'
import { Locale } from '@/i18n/routing'
import { ArrowUp, HambergerMenu } from 'iconsax-react'
import { useLocale } from 'next-intl'
import termsData, { TermsDataType } from './termsData'

export default function TermsAndConditions() {
    const locale = useLocale() as Locale
    const data = termsData[locale] as TermsDataType

    const items = Object?.keys(data)
        ?.map((key) =>
            key !== 'main'
                ? {
                      link: data[key]?.title
                          ?.replaceAll(' ', '-')
                          .toLowerCase(),
                      title: data[key]?.title,
                  }
                : undefined
        )
        .filter((item) => item !== undefined) as {
        title?: string
        link?: string
    }[]

    return (
        <div>
            <HeaderMobile
                title={data?.main?.terms as string}
                className="lg:hidden"
                component={
                    <Modal2
                        trigger={
                            <button type="button">
                                <HambergerMenu size="32" />
                            </button>
                        }
                        component={<NavigationContent items={items} />}
                        modalName=""
                    />
                }
            />

            <ContainerPrimary className="relative flex items-start py-14">
                <div>
                    <div className="mb-14">
                        <h1 className="text-[2rem] font-medium text-primary-700">
                            {data?.main?.title}
                        </h1>
                        <p className="font-medium text-grayscale-600">
                            {data?.main?.description}
                        </p>
                    </div>
                    <div className="flex max-w-3xl flex-col gap-10">
                        {Object?.keys(data)?.map(
                            (key) =>
                                key !== 'main' && (
                                    <Description
                                        key={key}
                                        id={data[key]?.title
                                            ?.replaceAll(' ', '-')
                                            .toLowerCase()}
                                        title={data[key]?.title}
                                        items={data[key]?.items}
                                        footerDescription={data[key]?.footer}
                                    />
                                )
                        )}
                    </div>

                    <p className="mt-16">{data?.main?.footer}</p>
                </div>

                <div className="top-14 mx-auto hidden lg:sticky lg:block">
                    <NavigationContent items={items} />
                </div>
            </ContainerPrimary>
        </div>
    )
}

type DescriptionProps = {
    id?: string
    title?: string
    headerDescription?: string
    items?: string[]
    footerDescription?: string
}

function Description({
    id,
    title,
    headerDescription,
    items,
    footerDescription,
}: DescriptionProps) {
    return (
        <div
            className="flex max-w-[52rem] flex-col gap-2 text-base font-medium"
            id={id}
        >
            {title && <h3 className="text-lg font-semibold">{title}</h3>}
            {headerDescription && <p>{headerDescription}</p>}
            <ul className="ms-8 list-outside list-disc">
                {items?.map((item, index) => (
                    <li key={`item-${index}`}>{item}</li>
                ))}
            </ul>
            {footerDescription && <p>{footerDescription}</p>}
        </div>
    )
}

type NavigationContentType = {
    items?: { title?: string; link?: string }[]
}
function NavigationContent({ items }: NavigationContentType) {
    const locale = useLocale() as Locale
    const data = termsData[locale] as TermsDataType
    return (
        <div className="top-14 rounded-xl p-4 lg:w-[25rem] lg:bg-grayscale-50 lg:shadow-xl">
            <p className="text-xl font-semibold text-primary-700">
                {data?.main?.tableOfContent}
            </p>
            <ul className="my-2 ms-6 flex list-outside list-decimal flex-col gap-3">
                {items?.map((item, index) => (
                    <li key={`nav-content-${index}`}>
                        <a
                            href={`/${locale}/terms#${item.link}`}
                            className="underline"
                        >
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
            <hr />
            <a
                href={`/${locale}/terms#${items?.[0]?.link}`}
                className="mt-2.5 flex items-center gap-2 font-bold text-grayscale-950"
            >
                {data?.main?.back} <ArrowUp size={16} />
            </a>
        </div>
    )
}
