import PaymentPending from "@/components/checkout/paymentPending";
import Header from "@/components/headers/header";
import AuthLayout from "@/layout/AuthLayout";

export default function page() {
    return (
        <div className="bg-grayscale-50">
            <AuthLayout>
            <Header mobile mobileMenu />
            <PaymentPending />
            </AuthLayout>
        </div>
    )
}