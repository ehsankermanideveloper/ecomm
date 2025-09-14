'use client'
import { useLocale, useTranslations } from 'next-intl'
import { FormEvent, useMemo, useState, type FC } from 'react'
import { Input } from '../form/input'
import { TextArea } from '../form/textArea'
import { cn } from '@/lib/utils'
import ContactUsButton from './button'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import useSendEmail from '@/queries/contact-us/useSendEmail'
import { toast } from 'react-toastify'

const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE as string
const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL as string

interface ContactFormProps {
    bg?: boolean
}

const ContactForm: FC<ContactFormProps> = ({ bg = false }) => {
    const locale = useLocale()

    const t = useTranslations()
    const { mutateAsync, isPending } = useSendEmail()

    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()

        if (!form.name || !form.phone || !form.email || !form.message) return

        mutateAsync({
            name: form.name,
            phone: form.phone,
            email: form.email,
            content: form.message,
        }).then((res) => {
            if (res) {
                setForm({
                    name: '',
                    phone: '',
                    message: '',
                    email: '',
                })
            }
            res.success
                ? toast.success(res?.snackbar?.message)
                : toast.error(res?.snackbar?.message)
        })
    }

    const supportAddress = useMemo(() => {
        switch (locale) {
            case 'en':
                return process.env.NEXT_PUBLIC_SUPPORT_ADDRESS_EN as string
            case 'ps':
                return process.env.NEXT_PUBLIC_SUPPORT_ADDRESS_PS as string
            default:
                return process.env.NEXT_PUBLIC_SUPPORT_ADDRESS_DARI as string
        }
    }, [locale])

    const bgStyle = bg
        ? {
              backgroundImage: 'url(/images/contact-us-bg.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
          }
        : {}

    return (
        <div className="space-y-6" style={bgStyle}>
            <div className="space-y-2">
                <p className="text-2xl font-bold text-grayscale-950">
                    {t('contact-us')}
                </p>
                <p className="text-base font-medium text-grayscale-700">
                    {t('contact-us-subtitle')}
                </p>
            </div>

            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                <form
                    className="flex grid-cols-1 flex-col gap-6 pt-4 md:grid md:grid-cols-2 md:pt-0"
                    onSubmit={handleSubmit}
                >
                    <Input
                        type="text"
                        label={t('name-full')}
                        value={form.name}
                        onChange={handleChange}
                        required
                        name="name"
                        placeholder={t('contact-placeholder-name')}
                    />
                    <Input
                        type="tel"
                        label={t('phone-number')}
                        value={form.phone}
                        onChange={handleChange}
                        required
                        name="phone"
                        placeholder="+93 79 ... ...."
                    />
                    <Input
                        type="email"
                        label={t('email')}
                        value={form.email}
                        onChange={handleChange}
                        required
                        name="email"
                        placeholder="username@mail.com"
                        dir="ltr"
                    />

                    <div className="col-span-2">
                        <TextArea
                            label={t('message')}
                            value={form.message}
                            onChange={handleChange}
                            required
                            name="message"
                            placeholder={t('contact-placeholder-message')}
                        />
                    </div>

                    <div className="col-span-2 flex justify-start">
                        <button
                            type="submit"
                            className={cn(
                                'rounded-lg bg-primary-600 px-10 py-1.5 text-white duration-200 hover:bg-primary-700',
                                form.name &&
                                    form.phone &&
                                    form.message &&
                                    form.email
                                    ? ''
                                    : 'pointer-events-none opacity-70'
                            )}
                            disabled={isPending}
                        >
                            {isPending ? t('send') + '...' : t('send')}
                        </button>
                    </div>
                </form>

                <div className="grid grid-cols-1 items-start gap-4">
                    <ContactUsButton
                        type="address"
                        title={t('address')}
                        value={supportAddress}
                    />
                    <ContactUsButton
                        type="tel"
                        title={t('call')}
                        value={formatAfghanPhoneNumber(supportPhone)}
                    />

                    <ContactUsButton
                        type="mailto"
                        title={t('email')}
                        value={supportEmail}
                    />
                </div>
            </div>
        </div>
    )
}
export default ContactForm
