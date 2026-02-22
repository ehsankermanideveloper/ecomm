interface BillingAddressProps {
    deliveryInstructions: string
    billingAddress: string
}

const BillingAddress = ({
    deliveryInstructions,
    billingAddress,
}: BillingAddressProps) => {
    return (
        <>
            <div className="flex flex-col gap-3 rounded-lg border border-grayscale-200 px-2 py-3">
                <h3 className="mb-3 text-lg font-bold text-grayscale-950">
                    آدرس تحویل
                </h3>
                <p className="text-sm text-grayscale-700">
                    {deliveryInstructions}
                </p>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-grayscale-200 px-2 py-3">
                <h3 className="mb-3 text-lg font-bold text-grayscale-950">
                    آدرس صورتحساب
                </h3>
                <p className="text-sm text-grayscale-700">{billingAddress}</p>
            </div>
        </>
    )
}

export default BillingAddress
