import { useQuery } from '@tanstack/react-query'
import getWidgetsData from './getWidgetsData'
import { useLocale } from 'next-intl'
import { Locale } from '@/i18n/routing'

export default function useWidgets() {
    const locale = useLocale() as Locale
    const { data, error } = useQuery({
        queryKey: ['widgets'],
        queryFn: async () => await getWidgetsData({ locale }),
        // initialData
    })

    return { data, error }
}
