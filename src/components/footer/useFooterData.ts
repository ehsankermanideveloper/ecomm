import { useTranslations } from 'next-intl'

const useFooterData = () => {
    const t = useTranslations()

    const useful = {
        title: t('useful-links'),
        items: [
            { name: t('privacy-&-policy'), link: '/policy#privacy' },
            { name: t('delivery-policy'), link: '/policy#delivery' },
            { name: t('return-policy'), link: '/policy#return' },
            {
                name: t('cancellation-policy'),
                link: '/policy#cancellation',
            },
            { name: t('FAQ'), link: '/faq' },
        ],
    }
    const socialNetworks = {
        title: t('need-help'),
        items: [
            { name: t('Whatsapp'), link: 'https://wa.me/989155706221' },
            { name: t('twitter'), link: 'https://x.com/bsla_tech/' },
            {
                name: t('linkedin'),
                link: 'https://www.linkedin.com/company/bsla-technologies',
            },
            { name: t('telegram'), link: 'https://t.me/bsla_technologies' },
        ],
    }
    const company = {
        title: t('company'),
        items: [
            { name: t('about-us'), link: '/about-us' },
            { name: t('contact-us'), link: '/contact-us' },
            // { name: t('help-&-support'), link: '/tutorial' },
            // {
            //     name: t('seller-center'),
            //     link: 'https://ecomm-dev-seller.liara.run',
            // },
        ],
    }

    const account = {
        title: t('account'),
        items: [
            { name: t('your-account'), link: '/dashboard/overview' },
            { name: t('your-orders'), link: '/dashboard/order' },
            {
                name: t('return-&-replacements'),
                link: '/dashboard/order/RETURNED',
            },
        ],
    }

    return { account, company, useful, socialNetworks }
}
export default useFooterData
