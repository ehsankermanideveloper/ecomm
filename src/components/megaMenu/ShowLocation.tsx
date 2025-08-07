'use client'
import { Location } from 'iconsax-react'
import type { FC } from 'react'
import Modal2 from '../modals/modal2'
import SelectLocation from '../selectLocation'
import { Button } from '../ui/button'
import useUserData from '@/queries/user/useUserData'

interface ShowLocationProps {}

const ShowLocation: FC<ShowLocationProps> = ({}) => {
    const { user } = useUserData()
    if (user?.address?.postalAddress)
        return (
            <span className="flex flex-row items-center justify-start gap-1">
                <Location className="mb-1 h-6 w-6" />
                <span
                    dir="ltr"
                    className="line-clamp-1 flex max-w-40 flex-row justify-start"
                >
                    {user?.address?.postalAddress}
                </span>
            </span>
        )
    return null

    // return (
    //     <Modal2
    //         trigger={
    //             <Button
    //                 variant="ghost"
    //                 className="flex flex-row items-center gap-2"
    //                 disabled
    //             >
    //                 <Location className="h-6 w-6" />
    //                 <span
    //                     dir="ltr"
    //                     className="line-clamp-1 flex max-w-40 flex-row justify-start"
    //                 >
    //                     {user?.address?.postalAddress}
    //                 </span>
    //             </Button>
    //         }
    //         component={<SelectLocation location={user?.address?.location} />}
    //         className="z-[999] h-[100%] w-[100%] overflow-auto lg:h-[80%] lg:max-w-[60%]"
    //         modalName="New Address"
    //     />
    // )
}
export default ShowLocation
