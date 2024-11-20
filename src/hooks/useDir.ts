import useLocale from './useLocale'

export default function useDir() {
    const { locale } = useLocale()

    return locale?.direction
}
