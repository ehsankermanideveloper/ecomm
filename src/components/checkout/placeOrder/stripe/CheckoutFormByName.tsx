import type { FC } from 'react'
import React, { useEffect, useState } from 'react'
import {
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement,
    useElements,
    useStripe,
    AddressElement,
} from '@stripe/react-stripe-js'
import { StripeCardNumberElementOptions } from '@stripe/stripe-js'
import OrderSummary from '../../cart/OrderSummary'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { useParams, useRouter } from 'next/navigation'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import useLoading from '@/hooks/useLoading'
import { useTranslations } from 'next-intl'
import useLocale from '@/hooks/useLocale'
import { zip } from 'lodash'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

const ELEMENT_OPTIONS: StripeCardNumberElementOptions = {
    style: {
        base: {
            color: '#32325d',
            fontFamily: 'Segoe UI, sans-serif',
            fontSize: '20px',
            '::placeholder': {
                color: '#a0aec0',
            },
        },
        invalid: {
            color: '#e53e3e',
            iconColor: '#e53e3e',
        },
    },
}

interface CheckoutFormByNameProps {
    clientSecret: string
}

const CheckoutFormByName: FC<CheckoutFormByNameProps> = ({ clientSecret }) => {
    const stripe = useStripe()
    const elements = useElements()
    const { locale } = useLocale()
    const [cardholderName, setCardholderName] = useState('')
    const [country, setCountry] = useState('')
    const [message, setMessage] = useState('')
    const router = useRouter()
    const { slug } = useParams()
    const orderCode = slug?.[1]
    const { result, loading } = useOrderDetails(orderCode)
    const { setLoading } = useLoading()
    const t = useTranslations()
    useEffect(() => {
        setLoading(false)
    }, [])

    const stripeSupportedCountries = [
        { code: 'US', name: 'United States' },
        { code: 'CA', name: 'Canada' },
        { code: 'GB', name: 'United Kingdom' },
        { code: 'AU', name: 'Australia' },
        { code: 'DE', name: 'Germany' },
        { code: 'FR', name: 'France' },
        { code: 'JP', name: 'Japan' },
        { code: 'IN', name: 'India' },
        { code: 'SG', name: 'Singapore' },
    ]

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!stripe || !elements) return

        const card = elements.getElement(CardNumberElement)
        if (!card) return

        const { error, paymentIntent } = await stripe.confirmCardPayment(
            clientSecret,
            {
                payment_method: {
                    card,
                    billing_details: {
                        name: cardholderName,
                        address: {
                            country,
                        },
                    },
                },
            }
        )

        if (error) {
            setMessage(`❌ ${t('payment-error')} ${error.message}`)
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            setMessage(`✅ ${t('payment-success')}`)
            setLoading(false)

            if (paymentIntent?.status === 'succeeded') {
                router.push(
                    `/${locale?.localeCode}/checkout/paymentStatus/${orderCode}`
                )
            }
        }
    }

    return (
        <form
            className="mt-5 flex w-full flex-col justify-between gap-20 lg:flex-row"
            onSubmit={handleSubmit}
        >
            <div className="flex w-full flex-col justify-center">
                <div className="m-auto grid w-96 grid-cols-12 gap-2" dir="ltr">
                    <div className="col-span-12" dir={locale?.direction}>
                        <InputWithActionButton
                            className=""
                            id="cardholder-name"
                            type="text"
                            value={cardholderName}
                            onChange={(e) => setCardholderName(e.target.value)}
                            placeholder={t('name-full')}
                            required
                            label={t('full-name')}
                        />
                    </div>

                    <div className="col-span-12">
                        <label className="text-sm font-medium text-[#3E5D66]">
                            {t('cart-number')}
                        </label>

                        <CardNumberElement
                            className="my-auto h-10 rounded-lg border border-[#ACC6CD] px-3 py-2 text-xl font-normal text-grayscale-950"
                            options={ELEMENT_OPTIONS}
                        />
                    </div>

                    <div className="col-span-6">
                        <label className="text-sm font-medium text-[#3E5D66]">
                            {t('expiration-date')}
                        </label>
                        <CardExpiryElement
                            className="my-auto h-10 rounded-lg border border-[#ACC6CD] px-3 py-2 text-xl font-normal text-grayscale-950"
                            options={ELEMENT_OPTIONS}
                        />
                    </div>

                    <div className="col-span-6">
                        <label className="text-sm font-medium text-[#3E5D66]">
                            CVC
                        </label>
                        <CardCvcElement
                            className="my-auto h-10 rounded-lg border border-[#ACC6CD] px-3 py-2 text-xl font-normal text-grayscale-950"
                            options={ELEMENT_OPTIONS}
                        />
                    </div>
                    <div className="col-span-12 text-grayscale-950">
                        <label className="text-sm font-medium text-[#3E5D66]">
                            {t('country-select')}
                        </label>
                        <Select
                            value={country}
                            onValueChange={(value) => setCountry(value)}
                        >
                            <SelectTrigger className="text-xl">
                                <SelectValue
                                    className="text-xl text-[#3E5D66]"
                                    placeholder={t('country-select')}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                {stripeSupportedCountries?.map((country) => (
                                    <SelectItem
                                        className="text-xl"
                                        key={country.code}
                                        value={country.code}
                                    >
                                        {country.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    {/* <div className="col-span-12">
                        <AddressElement options={{ mode: 'billing' }} />
                    </div> */}

                    <div className="col-span-12 text-sm text-error-600">
                        {message}
                    </div>
                </div>
            </div>

            <OrderSummary
                isLoading={loading}
                summary={result?.cart?.invoice}
                url="#"
                submit
                className="mx-auto max-w-[31.25rem] lg:sticky"
            />
        </form>
    )
}

export default CheckoutFormByName
