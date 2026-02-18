'use client'

import { useState, type FC } from 'react'
import { VerifyStatus } from '@/_types/user'
import ShowField from './information/ShowField'
import SellerPortalPopup from './SellerPortalPopup'
import type { ReactNode } from 'react'

interface SellerPortalShowFieldProps {
    editForm?:
        | React.ReactNode
        | (({ handleClose }: { handleClose: () => void }) => React.ReactNode)
    label: string | ReactNode
    status?: VerifyStatus
    value?: string | ReactNode
    className?: string
    modalName?: ReactNode
    Icon?: ReactNode
    valueStyle?: React.CSSProperties
    sellerPortal?: boolean
}

const SellerPortalShowField: FC<SellerPortalShowFieldProps> = ({
    editForm,
    label,
    status,
    value,
    className,
    modalName,
    valueStyle,
    sellerPortal = false,
    Icon,
}) => {
    const isSellerPortal = sellerPortal === true

    // If sellerPortal is true, we override the editForm to show popup instead
    const effectiveEditForm =
        isSellerPortal && editForm
            ? ({ handleClose }: { handleClose: () => void }) => (
                  <SellerPortalPopup onClose={handleClose} />
              )
            : editForm

    return (
        <ShowField
            editForm={effectiveEditForm}
            label={label}
            status={status}
            value={value}
            className={className}
            modalName={modalName}
            valueStyle={valueStyle}
            Icon={Icon}
        />
    )
}

export default SellerPortalShowField
