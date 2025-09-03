import useLocale from '@/hooks/useLocale'
import { ToastContainer } from 'react-toastify'

export default function ReactToastifyProvider() {
    const { locale } = useLocale()
    return (
        <ToastContainer
            position={locale?.direction === 'rtl' ? 'top-right' : 'top-left'}
            autoClose={5000}
            hideProgressBar={false}
            closeOnClick={true}
            pauseOnHover={true}
            draggable={true}
            rtl={locale?.direction === 'rtl'}
        />
    )
}
