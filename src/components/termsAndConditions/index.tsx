'use client'
import ContainerPrimary from '@/components/containers/primary'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import Modal2 from '@/components/modals/modal2'
import { Link } from '@/navigation'
import { ArrowUp, HambergerMenu } from 'iconsax-react'

export default function TermsAndConditions() {
    return (
        <div>
            <HeaderMobile
                title="Terms"
                className="lg:hidden"
                component={
                    <Modal2
                        trigger={
                            <button type="button">
                                <HambergerMenu size="32" />
                            </button>
                        }
                        component={<NavigationContent />}
                        modalName=""
                    />
                }
            />

            <ContainerPrimary className="relative flex items-start py-14">
                <div>
                    <div className="mb-14">
                        <h1 className="text-[2rem] font-medium text-primary-700">
                            Terms and Conditions
                        </h1>
                        <p className="font-medium text-grayscale-600">
                            Consider the following points for optimal use of
                            E-Comm services and applications.
                        </p>
                    </div>
                    <div className="flex max-w-3xl flex-col gap-10">
                        <Description
                            id="policy"
                            title="Privacy Policy"
                            headerDescription="Effective Date: [Current Date]"
                            footerDescription="At [Your E-commerce Website], we are committed to
                        protecting the privacy and security of our customers.
                        This Privacy Policy explains how we collect, use, and
                        protect your personal information when you visit our
                        website or make a purchase."
                        />

                        <Description
                            id="information"
                            title="Information We Collect"
                            headerDescription="We collect various types of personal information from
                        you, including:"
                            items={[
                                `Contact information (name, email address, phone
                            number, shipping address)`,
                                `Payment information (credit card number, expiration
                            date, billing address)`,
                                `Purchase history and preferences`,
                                `Browsing activity and interactions with our website`,
                                `Device information (IP address, browser type,
                            operating system)`,
                            ]}
                        />

                        <Description
                            id="personal-information"
                            title="How We Use Your Information"
                            items={[
                                'Process and fulfill your orders',
                                'Communicate with you about your orders, shipping, and customer service',
                                'Personalize your shopping experience and provide product recommendations',
                                'Prevent fraud and protect the security of our website and customers',
                                'Comply with legal and regulatory requirements',
                            ]}
                        />

                        <Description
                            id="share-information"
                            title="Sharing Your Information"
                            headerDescription="We may share your personal information with:"
                            items={[
                                'Service providers who assist us with website operations, order fulfillment, and customer service',
                                'Third-party advertising and marketing partners to deliver targeted ads and offers',
                                'Law enforcement or government agencies as required by law or to protect our rights',
                            ]}
                            footerDescription="We do not sell or rent your personal information to third parties for their own marketing purposes."
                        />

                        <Description
                            id="choices"
                            title="Your Choices"
                            headerDescription="You have the following choices regarding your personal information:"
                            items={[
                                'Opt out of marketing emails by clicking the ‘unsubscribe’ link at the bottom of the email or by contacting customer service',
                                'Disable cookies in your browser settings to limit some data collection',
                                'Request access to, correction of, or deletion of your personal information by contacting customer service',
                            ]}
                            footerDescription="We do not sell or rent your personal information to third parties for their own marketing purposes."
                        />

                        <Description
                            id="security"
                            title="Security"
                            headerDescription="We use reasonable security measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure."
                        />

                        <Description
                            title="Changes to This Policy"
                            headerDescription="We may update this Privacy Policy from time to time. We will
                    post the updated policy on our website and update the
                    effective date. Your continued use of our website after any
                    changes constitutes your acceptance of the new policy."
                        />

                        <div>
                            <Description
                                id="contact-us"
                                title="Contact Us"
                                headerDescription="If you have any questions or concerns about this Privacy
                    Policy or our privacy practices, please contact us at:"
                            />
                            <address>
                                [Your Company Name] <br />
                                [Address] <br />
                                [Phone Number] <br />
                                [Email Address]
                            </address>
                        </div>
                    </div>
                </div>

                <div className="top-14 mx-auto hidden lg:sticky lg:block">
                    <NavigationContent />
                </div>
            </ContainerPrimary>
        </div>
    )
}

type DescriptionProps = {
    id?: string
    title: string
    headerDescription?: string
    items?: string[]
    footerDescription?: string
}
function Description({
    id,
    title,
    headerDescription,
    items,
    footerDescription,
}: DescriptionProps) {
    return (
        <div
            className="flex max-w-[52rem] flex-col gap-2 text-base font-medium"
            id={id}
        >
            <h3 className="text-lg font-semibold">{title}</h3>

            {headerDescription && <p>{headerDescription}</p>}
            <ul className="ms-8 list-outside list-disc">
                {items?.map((item, index) => (
                    <li className={`terms-${index}`}>{item}</li>
                ))}
            </ul>

            {footerDescription && <p>{footerDescription}</p>}
        </div>
    )
}

function NavigationContent() {
    const navigationContent = [
        {
            title: 'What personal information we collect',
            link: '#information',
        },

        {
            title: 'What we do with the personal information we collect',
            link: '#personal-information',
        },

        {
            title: 'When we disclose personal information',
            link: '#',
        },

        {
            title: 'How we use cookies and collect information to other countries',
            link: '#',
        },

        {
            title: 'security',
            link: '#security',
        },

        {
            title: 'We may transfer personal information to other countries',
            link: '#',
        },
        {
            title: 'Links to other websites',
            link: '#share-information',
        },
        {
            title: 'Your choices',
            link: '#choices',
        },
    ]
    return (
        <div className="top-14 rounded-xl p-4 lg:w-[25rem] lg:bg-grayscale-50 lg:shadow-xl">
            <p className="text-xl font-semibold text-primary-700">
                Table of content
            </p>
            <ul className="my-2 ms-6 flex list-outside list-decimal flex-col gap-3">
                {navigationContent?.map((item, index) => (
                    <li key={`nav-content-${index}`}>
                        <Link
                            // @ts-expect-error
                            href={item?.link}
                            className="underline"
                        >
                            {item?.title}
                        </Link>
                    </li>
                ))}
            </ul>
            <hr />

            <Link
                // @ts-expect-error
                href={`#policy`}
                className="mt-2.5 flex items-center gap-2 font-bold text-grayscale-950"
            >
                Back to top <ArrowUp size={16} />
            </Link>
        </div>
    )
}
