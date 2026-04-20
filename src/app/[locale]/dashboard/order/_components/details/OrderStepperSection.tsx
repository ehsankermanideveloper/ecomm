import { OrderStepper, OrderStepperType } from '../shared'

interface OrderStepperSectionProps {
    stepperData?: OrderStepperType | null
    currentStep?: number
}

const OrderStepperSection = ({
    stepperData,
    currentStep,
}: OrderStepperSectionProps) => {
    // Don't render if no stepper data
    if (!stepperData) return null

    return (
        <div className="mb-8 overflow-hidden">
            <OrderStepper
                data={{
                    ...stepperData,
                    currentStep: currentStep ?? 0,
                }}
                className="text-xs leading-10 lg:min-w-full"
            />
        </div>
    )
}

export default OrderStepperSection
