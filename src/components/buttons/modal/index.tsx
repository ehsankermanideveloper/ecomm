import { type ButtonModal } from './type'

export default function ButtonModal({
    activeModal,
    query,
    ...rest
}: ButtonModal) {
    const addHashToUrl = (hash: string) => {
        if (typeof window !== 'undefined') {
            window.history.pushState(null, '', `${query ?? ''}#${hash}`)
        }
    }

    return (
        <button
            type="button"
            onClick={(e) => {
                if (activeModal) {
                    addHashToUrl(activeModal)
                }
            }}
            {...rest}
        />
    )
}
