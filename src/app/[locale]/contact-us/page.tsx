import ContactUs from '@/components/contactUs'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../messages/${params.locale}.json`)

    return {
        title: t['contact-us'],
    }
}

export default function page() {
    return <ContactUs />
}
