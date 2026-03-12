'use server'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { type FC } from 'react'
import { type Breadcrumb } from './type'
import { getTranslations } from 'next-intl/server'

const Breadcrumb: FC<Breadcrumb> = async ({ data, className }) => {
    const t = await getTranslations()
    const isLast = (index: number) => (data.length === index + 1 ? true : false)

    return (
        <nav aria-label="Breadcrumb">
            <ol
                className={cn(
                    'scroll-0 flex flex-row items-center justify-start gap-2 overflow-x-auto whitespace-nowrap text-sm font-normal text-grayscale-600',
                    className
                )}
            >
                <li>
                    <Link
                        href={'/'}
                        className="underline-offset-4 hover:underline"
                    >
                        {t('home-title')}
                    </Link>
                </li>

                {data?.map((item, index) => (
                    <li className="flex items-center gap-2" key={item?.url}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="rtl:rotate-180"
                        >
                            <path
                                d="M2.99994 8.00181L12.9981 7.99989M12.9981 7.99989L10.3063 5.30712M12.9981 7.99989L10.3063 10.6927"
                                stroke="#4B737E"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        {/* {isLast(index) ? (
                        <span className="text-[#070707]">{item.title}</span>
                    ) : (
                        <Link
                            href={item.url}
                            className="underline-offset-4 hover:underline"
                        >
                            {item.title}
                        </Link>
                    )} */}

                        <Link
                            // @ts-expect-error
                            href={item?.url}
                            className={cn(
                                'underline-offset-4 hover:underline',
                                data?.length === index + 1 &&
                                    'text-grayscale-950'
                            )}
                        >
                            {item?.title}
                        </Link>
                    </li>
                ))}
            </ol>
        </nav>
    )
}
export default Breadcrumb
