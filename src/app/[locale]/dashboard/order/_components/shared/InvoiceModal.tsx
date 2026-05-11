'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Badge } from '@/components/ui/badge'
import useSupport from '@/queries/settings/useSupport'
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Call, Global, ReceiptText, Sms } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ReactNode, useMemo, useRef } from 'react'
import { useReactToPrint } from 'react-to-print'
import type {
    InvoiceData,
    InvoiceItem,
} from '../../[type]/details/[code]/types'
import { getVariantBadgeClassName } from '../../_utils/variantUtils'

export type { InvoiceData, InvoiceItem }

/** Fixed company footer (not from order API) */

interface InvoiceModalProps {
    open: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    invoice: InvoiceData
    children?: ReactNode
}

const InvoiceModal = ({
    open,
    onClose,
    onOpenChange,
    invoice,
    children,
}: InvoiceModalProps) => {
    const { isDesktop: responsiveIsDesktop } = useResponsive()
    const dir = useDir()
    const t = useTranslations('invoiceModal')
    const contentRef = useRef<HTMLDivElement>(null)
    const { data } = useSupport()
    const INVOICE_FOOTER = {
phone: data?.result?.phone,
email: data?.result?.email,
website: '4Sough.com',
} as const
    const printPageStyle = useMemo(
        () => `
            @page {
                size: A4;
                margin: 12mm;
            }
            @media print {
                html, body {
                    direction: ${dir} !important;
                }
                body {
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
                .fixed, .absolute, .sticky {
                    position: static !important;
                }
                .overflow-y-auto, .overflow-auto, .overflow-hidden {
                    overflow: visible !important;
                }
                .invoice-print-area {
                    width: 100% !important;
                    max-width: 100% !important;
                }
            }
        `,
        [dir]
    )

    const reactToPrintFn = useReactToPrint({
        contentRef,
        pageStyle: printPageStyle,
    })

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    const handlePrint = () => {
        if (contentRef.current) reactToPrintFn()
    }

    const handleDownloadPDF = async () => {
        if (!contentRef.current) return

        const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
            import('html2canvas'),
            import('jspdf'),
        ])

        const el = contentRef.current

        const canvas = await html2canvas(el, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false,
            scrollX: 0,
            scrollY: -window.scrollY,
            width: el.scrollWidth,
            height: el.scrollHeight,
            windowWidth: el.scrollWidth,
            windowHeight: el.scrollHeight,
            onclone: (_clonedDoc, clonedEl) => {
                clonedEl.style.overflow = 'visible'
                clonedEl.style.height = 'auto'
                clonedEl.style.maxHeight = 'none'
                let p: HTMLElement | null = clonedEl.parentElement
                while (p) {
                    p.style.overflow = 'visible'
                    p.style.maxHeight = 'none'
                    p = p.parentElement
                }
            },
        })

        const pdf = new jsPDF('p', 'mm', 'a4')

        const pageWidth = pdf.internal.pageSize.getWidth()
        const pageHeight = pdf.internal.pageSize.getHeight()
        const margin = 12
        const printableWidth = pageWidth - margin * 2
        const printableHeight = pageHeight - margin * 2
        const pxPerMm = canvas.width / printableWidth
        const pageHeightPx = Math.floor(printableHeight * pxPerMm)
        let renderedHeightPx = 0
        let pageIndex = 0

        while (renderedHeightPx < canvas.height) {
            const sliceHeightPx = Math.min(
                pageHeightPx,
                canvas.height - renderedHeightPx
            )

            const pageCanvas = document.createElement('canvas')
            pageCanvas.width = canvas.width
            pageCanvas.height = sliceHeightPx

            const pageCtx = pageCanvas.getContext('2d')
            if (!pageCtx) break

            pageCtx.drawImage(
                canvas,
                0,
                renderedHeightPx,
                canvas.width,
                sliceHeightPx,
                0,
                0,
                canvas.width,
                sliceHeightPx
            )

            const pageImgData = pageCanvas.toDataURL('image/png')
            const pageHeightMm = sliceHeightPx / pxPerMm

            if (pageIndex > 0) pdf.addPage()
            pdf.addImage(
                pageImgData,
                'PNG',
                margin,
                margin,
                printableWidth,
                pageHeightMm
            )

            renderedHeightPx += sliceHeightPx
            pageIndex += 1
        }

        const fileName = `invoice-${invoice.invoiceNumber || 'document'}.pdf`
        pdf.save(fileName)
    }

    const desktopHeader = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
            <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                <ReceiptText size="20" className="text-primary-600" />
            </div>
        </div>
    )

    const formatAmount = (value: number) => {
        const symbol = invoice.currencySymbol?.trim() || t('currencySymbol')
        return `${value.toLocaleString()} ${symbol}`
    }

    const InvoiceContent = ({ handleClose }: { handleClose: () => void }) => (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {isDesktop && <div className="mb-4">{desktopHeader}</div>}

            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                <div
                    ref={contentRef}
                    dir={dir}
                    className="invoice-print-area space-y-6 rounded-2xl border border-grayscale-100 p-4 shadow-none"
                >
                    <div className="flex items-center justify-between border-b border-grayscale-200 pb-4">
                         <Image
                   loading="lazy"
                            src="/Logo-dark.svg"
                            alt="4sough"
                            width={150}
                            height={36}
                            className="h-9 w-auto"
                        />
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-medium text-grayscale-700">
                                {t('invoiceNumber')}:{' '}
                            </span>
                            <span className="text-xl font-bold text-grayscale-950">
                                {invoice.invoiceNumber}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-3">
                            <h3 className="text-base font-bold text-grayscale-950">
                                {t('shipTo')}
                            </h3>
                            <div className="space-y-1.5 text-sm">
                                <p className="text-xs font-normal text-grayscale-700">
                                    {t('recipientName')}:
                                </p>
                                <p className="text-sm font-semibold text-grayscale-950">
                                    {invoice.customerName || '—'}
                                </p>
                                <p className="text-xs font-normal text-grayscale-700">
                                    {t('shippingAddress')}:
                                </p>
                                <p className="text-wrap text-sm font-semibold text-grayscale-950">
                                    {invoice.customerAddress || '—'}
                                </p>
                                <p className="text-xs font-normal text-grayscale-700">
                                    {t('phoneNumber')}:
                                </p>
                                <p className="text-sm font-semibold text-grayscale-950">
                                    {invoice.customerPhone || '—'}
                                </p>
                            </div>
                        </div>

                        <div className="min-w-0 flex-1 space-y-4">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-grayscale-700">
                                    {t('paymentStatus')}:
                                </span>
                                <Badge
                                    className={getVariantBadgeClassName(
                                        invoice.status?.variant
                                    )}
                                >
                                    {invoice.status?.name || '—'}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-grayscale-700">
                                    {t('issueDate')}:
                                </span>
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {invoice.issueDate || '—'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-grayscale-700">
                                    {t('dueDate')}:
                                </span>
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {invoice.dueDate || '—'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-grayscale-700">
                                    {t('reference')}:
                                </span>
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {invoice.referenceNumber?.trim() || '—'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-grayscale-300">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-grayscale-100">
                                    <TableHead className="min-w-[220px] px-4 py-3 text-sm font-normal text-grayscale-700">
                                        {t('description')}
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-center text-sm font-normal text-grayscale-700">
                                        {t('quantity')}
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-center text-sm font-normal text-grayscale-700">
                                        {t('unitPrice')}
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-center text-sm font-normal text-grayscale-700">
                                        {t('amount')}
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoice.items.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={4}
                                            className="py-8 text-center text-sm text-grayscale-500"
                                        >
                                            —
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    invoice.items.map((item, index) => (
                                        <TableRow
                                            key={index}
                                            className="border-b"
                                        >
                                            <TableCell className="px-4 py-4">
                                                <div>
                                                    <p className="text-sm font-normal text-grayscale-950">
                                                        {item.description}
                                                    </p>
                                                    {item.subText && (
                                                        <p className="text-xs text-gray-600">
                                                            {item.subText}
                                                        </p>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-4 py-4 text-center text-sm font-normal text-grayscale-700">
                                                {item.quantity}
                                            </TableCell>
                                            <TableCell className="px-4 py-4 text-center text-sm font-normal text-grayscale-950">
                                                {formatAmount(item.unitPrice)}
                                            </TableCell>
                                            <TableCell className="px-4 py-4 text-center text-sm font-normal text-grayscale-950">
                                                {formatAmount(item.amount)}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    <div
                        className={cn(
                            'w-[44%]',
                            dir === 'ltr' ? 'md:me-auto' : 'md:ms-auto'
                        )}
                    >
                        <div className="flex h-12 items-center justify-between rounded-t-2xl border border-grayscale-300 px-4">
                            <span className="text-sm font-semibold text-grayscale-950">
                                {t('total')}:
                            </span>
                            <span className="text-sm font-semibold text-grayscale-700">
                                {formatAmount(invoice.total)}
                            </span>
                        </div>
                        <div className="flex h-12 items-center justify-between rounded-b-2xl bg-grayscale-900 px-4 text-white">
                            <span className="text-sm font-semibold">
                                {t('totalDue')}:
                            </span>
                            <span className="text-sm font-semibold">
                                {formatAmount(invoice.totalDue)}
                            </span>
                        </div>
                    </div>

                    <div className="pt-10 md:pt-20">
                        <div className="grid grid-cols-1 gap-3 border-t border-grayscale-200 py-4 text-sm text-grayscale-700 sm:grid-cols-3 sm:gap-4 print:grid-cols-3">
                            <div className="flex min-w-0 items-center gap-2">
                                <a
                                    href={`tel:${INVOICE_FOOTER.phone}`}
                                    className="truncate whitespace-nowrap hover:text-grayscale-900"
                                >
                                    {INVOICE_FOOTER.phone}
                                </a>
                                <Call
                                    size={20}
                                    className="shrink-0 text-grayscale-950"
                                />
                            </div>
                            <div className="flex min-w-0 items-center gap-2">
                                <a
                                    href={`mailto:${INVOICE_FOOTER.email}`}
                                    className="truncate whitespace-nowrap hover:text-grayscale-900"
                                >
                                    {INVOICE_FOOTER.email}
                                </a>
                                <Sms
                                    size={20}
                                    className="shrink-0 text-grayscale-950"
                                />
                            </div>
                            <div className="flex min-w-0 items-center gap-2">
                                <a
                                    href={`https://${INVOICE_FOOTER.website}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="truncate whitespace-nowrap hover:text-grayscale-900"
                                >
                                    {INVOICE_FOOTER.website}
                                </a>
                                <Global
                                    size={20}
                                    className="shrink-0 text-grayscale-950"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className={cn(
                    'flex items-center gap-3 py-4',
                    !isDesktop && 'border-t border-grayscale-100'
                )}
            >
                <Button
                    variant="outline"
                    onClick={handlePrint}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    {t('print')}
                </Button>
                <Button
                    onClick={() => void handleDownloadPDF()}
                    className={cn(
                        isDesktop ? 'flex-none px-6' : 'flex-1',
                        'bg-blue-600 hover:bg-blue-700'
                    )}
                >
                    {t('downloadPdf')}
                </Button>
            </div>
        </div>
    )

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={isDesktop ? undefined : 'Invoice'}
            desktopWidth="max-w-2xl"
            desktopHeight="max-h-[90vh]"
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) =>
                children ? (
                    <>{children}</>
                ) : (
                    <InvoiceContent handleClose={handleClose} />
                )
            }
        </ResponsiveModal>
    )
}

export default InvoiceModal
