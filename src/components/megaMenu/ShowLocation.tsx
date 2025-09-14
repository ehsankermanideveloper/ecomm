'use client'
import useMapReverseGeocode from '@/queries/addresses/useMapReverseGeocode'
import useUserData from '@/queries/user/useUserData'
import { Location } from 'iconsax-react'
import { useEffect, useState, type FC } from 'react'

interface ShowLocationProps {}

const ShowLocation: FC<ShowLocationProps> = ({}) => {
    const { user } = useUserData()
    const { mutateAsync } = useMapReverseGeocode()
    const [location, setLocation] = useState()
    // useEffect(() => {
    //     if ('geolocation' in navigator) {
    //         navigator.geolocation.getCurrentPosition(
    //             (position) => {
    //                 mutateAsync({
    //                     lat: position.coords.latitude,
    //                     lng: position.coords.longitude,
    //                 }).then((res) => {
    //                     setLocation(res)
    //                 })
    //             },
    //             (error) => {
    //                 console.error('Error getting location:', error.message)
    //             }
    //         )
    //     } else {
    //         console.log('Geolocation is not supported by this browser.')
    //     }
    // }, ['geolocation'])
    if (user?.address)
        return (
            <span className="flex flex-row items-center justify-start gap-1">
                <Location className="mb-1 h-6 w-6" />
                <span
                    dir="ltr"
                    className="line-clamp-1 flex max-w-40 flex-row justify-start"
                >
                    {user?.address?.city?.name || user?.address?.country?.name}
                </span>
            </span>
        )
    // return location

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
