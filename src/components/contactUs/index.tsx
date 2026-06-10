import Link from 'next/link'
import ContainerPrimary from '../containers/primary'
import BoxReturn from '@/components/icons/boxReturn'
import BoxRemove from '@/components/icons/boxRemove'
import BoxTime from '@/components/icons/boxTime'
import Card from '@/components/icons/card'
import Truck from '@/components/icons/truck'
import UserMessageSupport from '@/components/icons/userMessageSupport'
import Map from '@/components/icons/map'
import { LocaleCode } from '@/hooks/useLocale'
import getContactUsData from '@/queries/contact-us/useContactUs'
import { getLocale, getTranslations } from 'next-intl/server'
import Breadcrumb from '../breadcrumb'
import LayoutMobile from '../mobileLayout'
import ContactForm from './ContactForm'

export default async function ContactUs() {
    const locale = await getLocale()
    const t = await getTranslations()
    const data = getContactUsData(locale as LocaleCode)

    const inquiriesData = [
        {
            icon: BoxRemove,
            title: t('order-cancellation-title'),
            description: t('order-cancellation-description'),
            link: 'https://4sough.com/l/faq-cat/%d9%84%d8%ba%d9%88-%d8%b3%d9%81%d8%a7%d8%b1%d8%b4/',
        },
        {
            icon: BoxTime,
            title: t('order-tracking-title'),
            description: t('order-tracking-description'),
            link: 'https://4sough.com/l/faq-cat/order-tracking/',
        },
        {
            icon: BoxReturn,
            title: t('returnable-products-title'),
            description: t('returnable-products-description'),
            link: 'https://4sough.com/l/faq-cat/returned-goods/',
        },
        {
            icon: Card,
            title: t('payment-methods-title'),
            description: t('payment-methods-description'),
            link: 'https://4sough.com/l/faq-cat/%d8%b1%d9%88%d8%b4%d9%87%d8%a7%db%8c-%d9%be%d8%b1%d8%af%d8%a7%d8%ae%d8%aa/',
        },
        {
            icon: Truck,
            title: t('shipping-delivery-title'),
            description: t('shipping-delivery-description'),
            link: 'https://4sough.com/l/faq-cat/%d8%a7%d8%b1%d8%b3%d8%a7%d9%84-%d9%88-%d8%aa%d8%ad%d9%88%db%8c%d9%84/',
        },
        {
            icon: UserMessageSupport,
            title: t('customer-support-title'),
            description: t('customer-support-description'),
            link: 'https://4sough.com/l/helpdesk/',
        },
    ]

    return (
        <LayoutMobile title={t('contact-us')} backUrl="/">
            <ContainerPrimary className="relative z-0 lg:py-20">
                <div className='hidden lg:block'>
                    <Breadcrumb
                    data={[{ href: '/contact-us', title: t('contact-us') }]}
                />
                </div>
               <div className="w-full lg:w-[80%] mx-auto">
                 <div className="absolute left-0 hidden w-full lg:block">
                    <Map className="w-[95%] max-w-[1024px]" />
                </div>
                <div className="z-10 lg:mt-24">
                    <ContactForm />
                </div>

                <div className="mt-10 flex flex-col gap-10">
                    <div className="flex flex-col items-center gap-5">
                        <h2 className="text-2xl font-bold text-grayscale-950">
                            {data?.popularInquiries}
                        </h2>
                        <p className="w-full lg:w-[88%] text-base text-center font-medium text-grayscale-700">
                            {data?.popularInquiriesDescription}
                        </p>
                    </div>

                    {/* اصلاح چیدمان با گرید واکنش‌گرا */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        {inquiriesData.map((item, index) => (
                            <Link
                                key={`info-card-${index}`}
                                href={item.link}
                                className={`
                                    flex flex-col items-center justify-center gap-4
                                    rounded-xl bg-white p-4
                                    shadow-[0_4px_16px_0_rgba(0,0,0,0.12)]
                                    hover:shadow-lg transition-shadow
                                `}
                            >
                                <item.icon className=" text-primary-600" size={50} />
                                <h4 className="text-base lg:text-xl font-semibold text-grayscale-950 text-center">
                                    {item.title}
                                </h4>
                                <p className="text-xs font-normal text-grayscale-950 text-center">
                                    {item.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
               </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}