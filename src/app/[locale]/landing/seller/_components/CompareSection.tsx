'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Shop, TickCircle } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { warningItems, successItems } from '../_api/staticData'
import { Locale } from '@/i18n/routing'
import useDir from '@/hooks/useDir'

export default function CompareSection() {
    const { isDesktop } = useResponsive()
    const locale = useLocale() as Locale
    const dir = useDir()
    const t = useTranslations()

    const R = 96
    const angleStart = Math.PI / 2
    const angleEnd = -Math.PI / 2

    return (
        <ContainerPrimary>
            <div>
                <h2 className="mb-2 text-center font-semibold text-[#333740] md:text-xl">
                    {t('sell-24h')}
                </h2>
                <p className="mb-10 text-center text-sm font-normal text-[#737780] md:text-lg">
                    {t('sell-with-chaharsough')}
                </p>
            </div>

            <div className="relative flex flex-col items-center gap-6 py-5 lg:flex-row lg:gap-2">
                <div className="relative flex w-full flex-col items-center justify-end rounded-3xl lg:w-auto lg:flex-1 lg:flex-row">
                    <div className="relative flex h-[112px] w-[342px] flex-col items-center justify-center gap-3 rounded-t-full bg-blue-50 lg:ms-auto lg:h-[357px] lg:w-[192px] lg:rounded-s-full lg:rounded-te-none">
                        <svg
                            className="h-14 w-14 lg:h-[100px] lg:w-[100px]"
                            viewBox="0 0 100 100"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M31.2502 75.0005C34.7019 75.0006 37.5002 77.7987 37.5002 81.2505C37.5 84.702 34.7018 87.5004 31.2502 87.5005C27.7985 87.5005 25.0004 84.7021 25.0002 81.2505C25.0002 77.7987 27.7984 75.0005 31.2502 75.0005ZM68.7502 75.0005C72.2019 75.0006 75.0002 77.7987 75.0002 81.2505C75.0002 84.7022 72.2019 87.5004 68.7502 87.5005C65.2984 87.5005 62.5002 84.7022 62.5002 81.2505C62.5002 77.7987 65.2984 75.0005 68.7502 75.0005ZM8.6838 11.4633C9.25622 9.83529 11.0401 8.97999 12.6682 9.55221L13.924 9.99362C16.4928 10.8966 18.6748 11.6638 20.3918 12.5063C22.2278 13.4072 23.8024 14.5167 24.9865 16.2495C26.1614 17.9688 26.6465 19.8551 26.8703 21.9233C26.9705 22.8491 27.0231 23.8741 27.051 25.0005H71.3772C78.3978 25.0005 84.7178 25.0002 86.5676 27.4048C88.4173 29.8092 87.6945 33.4323 86.2482 40.6782L84.1652 50.7817C82.8523 57.1516 82.1963 60.3371 79.8977 62.2104C77.5988 64.0838 74.3462 64.0835 67.842 64.0835H45.7463C34.1262 64.0835 28.3162 64.0833 24.7063 60.2758C21.0962 56.4682 20.8322 52.423 20.8322 40.1665V29.3266C20.8322 26.2437 20.8279 24.1803 20.6565 22.5962C20.4926 21.0824 20.2024 20.3262 19.8264 19.7758C19.4595 19.2389 18.9023 18.7366 17.6389 18.1167C16.2937 17.4567 14.4653 16.8085 11.6838 15.8305L10.5959 15.4477C8.96771 14.8753 8.11136 13.0915 8.6838 11.4633ZM42.6643 36.978C42.3759 35.2766 40.7632 34.1313 39.0617 34.4194C37.3601 34.7077 36.214 36.3204 36.5022 38.0219L38.7033 51.0132C38.9916 52.7147 40.6043 53.8608 42.3059 53.5727C44.0075 53.2845 45.1537 51.6709 44.8654 49.9692L42.6643 36.978ZM65.2229 34.4194C63.5214 34.1314 61.9087 35.2766 61.6203 36.978L59.4191 49.9692C59.1309 51.6709 60.2771 53.2845 61.9787 53.5727C63.6803 53.8609 65.293 52.7147 65.5813 51.0132L67.7824 38.0219C68.0706 36.3204 66.9244 34.7077 65.2229 34.4194Z"
                                fill="#315EC2"
                            />
                        </svg>
                        <h3 className="text-center text-sm font-normal text-primary-700 lg:hidden">
                            {t('chaharsough-market')}
                        </h3>
                        <h3
                            className="text-sx hidden text-center font-normal text-primary-700 lg:block"
                            dangerouslySetInnerHTML={{
                                __html: t('chaharsough-market-br'),
                            }}
                        />
                    </div>
                    <ul className="mt-6 flex w-full flex-col items-start gap-6 lg:absolute lg:end-60 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:items-end lg:gap-12">
                        {successItems[locale]?.map((item, idx) => {
                            const N = successItems[locale]?.length
                            const angle =
                                angleStart +
                                (idx / (N - 1)) * (angleEnd - angleStart)

                            const x = R * Math.cos(angle)
                            const offset = x - R
                            return (
                                <li
                                    key={idx}
                                    className={cn(
                                        'inline-flex items-center gap-2 rounded-xl bg-red-100 p-0.5 text-sm lg:flex-row-reverse lg:text-nowrap lg:text-base',
                                        'bg-gradient-to-l from-[#EBF0FD] to-[#FBFCFF] rtl:bg-gradient-to-r'
                                    )}
                                    style={
                                        isDesktop
                                            ? {
                                                  [dir === 'ltr'
                                                      ? 'marginRight'
                                                      : 'marginLeft']:
                                                      `${offset}px`,
                                              }
                                            : {}
                                    }
                                >
                                    <TickCircle
                                        variant="Bulk"
                                        size={27}
                                        color="#27B365"
                                    />
                                    <span>{item}</span>
                                </li>
                            )
                        })}
                    </ul>
                </div>

                <div className="hidden h-[542px] border-r-2 border-dashed border-[#737780] lg:block" />

                <div className="relative flex flex-1 flex-col items-center justify-start rounded-3xl">
                    <div className="relative flex h-[112px] w-[342px] flex-col items-center justify-center gap-3 rounded-t-full bg-red-50 lg:me-auto lg:h-[357px] lg:w-[192px] lg:rounded-e-full lg:rounded-ts-none">
                        <Shop
                            size={isDesktop ? 100 : 56}
                            className="text-red-700"
                            variant="Bold"
                        />
                        <h3 className="text-sx text-center font-normal text-red-700">
                            {t('shop')}
                        </h3>
                    </div>
                    <ul className="mt-6 flex flex-col items-start gap-6 lg:absolute lg:start-60 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:gap-12">
                        {warningItems[locale]?.map((item, idx) => {
                            const N = warningItems[locale]?.length
                            const angle =
                                angleStart +
                                (idx / (N - 1)) * (angleEnd - angleStart)

                            const x = R * Math.cos(angle)
                            const offset = x - R

                            return (
                                <li
                                    key={idx}
                                    className={cn(
                                        'inline-flex items-center gap-2 rounded-xl px-1 py-0.5 text-sm lg:text-nowrap lg:text-base',
                                        'bg-gradient-to-r from-[#FFFAFA] to-[#FDE6E6] rtl:bg-gradient-to-l'
                                    )}
                                    style={
                                        isDesktop
                                            ? {
                                                  [dir === 'rtl'
                                                      ? 'marginRight'
                                                      : 'marginLeft']:
                                                      `${offset}px`,
                                              }
                                            : {}
                                    }
                                >
                                    <span className="inline-flex h-[27px] w-[27px] items-center justify-center rounded-full bg-red-300 text-[8px]">
                                        ❌
                                    </span>
                                    <span>{item}</span>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </ContainerPrimary>
    )
}
