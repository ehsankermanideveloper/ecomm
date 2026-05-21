import type jsPDF from 'jspdf'
import { useCallback, useRef, useState } from 'react'
import { renderQrPdf } from './pdfRender'

export function useQrPdfExport(qrCode?: string) {
    const contentRef = useRef<HTMLDivElement>(null)
    const [isBusy, setIsBusy] = useState(false)

    const runPdfAction = useCallback(
        async (action: (pdf: jsPDF) => void, errorMessage: string) => {
            if (!qrCode || !contentRef.current || isBusy) return

            setIsBusy(true)
            try {
                const pdf = await renderQrPdf(contentRef.current)
                action(pdf)
            } catch (err) {
                console.error(errorMessage, err)
            } finally {
                setIsBusy(false)
            }
        },
        [qrCode, isBusy]
    )

    return { contentRef, isBusy, runPdfAction }
}
