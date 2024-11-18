import { useParams } from 'next/navigation'

export default function useDir() {
    const { locale } = useParams()
    return locale === 'fa-AF' || locale === 'pa' ? 'rtl' : 'ltr'
}
