import { Button } from '@/components/ui/button'
import ResponsiveMenu from '@/components/ui/responsive-menu'
import { useTranslations } from 'next-intl'

interface OrderActionsProps {
    onSupportClick: () => void
    menuItems: {
        text: string
        onClick: () => void
        disabled?: boolean
        className?: string
    }[]
}

const OrderActions = ({ onSupportClick, menuItems }: OrderActionsProps) => {
    const t = useTranslations()

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="secondary"
                className="w-full font-semibold"
                onClick={onSupportClick}
            >
                {t('contact-support')}
            </Button>
            <ResponsiveMenu
                menuItems={menuItems.map((item) => ({
                    label: item.text,
                    onClick: item.onClick,
                    disabled: item.disabled,
                    className: item.className,
                }))}
                className="flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50"
                menuClassName='w-[150px]'
            />
        </div>
    )
}

export default OrderActions
