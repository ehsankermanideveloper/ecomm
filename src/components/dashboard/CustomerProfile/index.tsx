'use client'
import { useUserData, VerifyStatus } from '@/queries/user/getUserData'
import { useEffect, type FC } from 'react'
import ShowField from './component/ShowField'
import EditFirstLastName from './component/EditFirstLastName'
import EditIdNumber from './component/EditIdNumber'
import EditPhoneNumber from './component/editPhoneNumber'
import EditEmail from './component/editEmail'
import ChangePasswordForm from './component/ChangePasswordForm'
import EditBirthDateForm from './component/EditBirthDateForm'
import { format, parseISO } from 'date-fns'

interface CustomerProfileProps {}

const CustomerProfile: FC<CustomerProfileProps> = ({}) => {
    const { userData } = useUserData()

    useEffect(() => {}, [userData])

    return (
        userData && (
            <div className="grid w-full grid-cols-12 gap-2 lg:gap-6 divide-y-2 lg:divide-y-0">
                <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="FirstName & LastName"
                    value={userData?.firstName + ' ' + userData?.lastName}
                    editForm={EditFirstLastName}
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Id Number"
                    value={userData?.idNumber}
                    status={userData?.verifiedIdNumber}
                    editForm={EditIdNumber}
                /> */}
                <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Phone Number"
                    value={userData?.phone}
                    status={userData?.verifiedPhone}
                    editForm={EditPhoneNumber}
                />
                <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Email"
                    value={userData?.email}
                    status={userData?.verifiedEmail}
                    editForm={EditEmail}
                />
                <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Password"
                    value={'************'}
                    editForm={ChangePasswordForm}
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Bank Account"
                    value={'AE03 0671 2345 6789 0123 456'}
                    status={VerifyStatus.REJECTED}
                /> */}
                <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Birthday"
                    value={userData?.birthDate&&format(parseISO(userData?.birthDate), 'yyyy,MMM,dd')}
                    editForm={EditBirthDateForm}
                />
                {/* <ShowField
                    className="col-span-12 lg:col-span-6 "
                    label="Tax Code"
                    value={''}
                /> */}
                {/* <ShowField
                    className="col-span-12 lg:col-span-6"
                    label="Your Job"
                    value={''}
                /> */}
            </div>
        )
    )
}
export default CustomerProfile
