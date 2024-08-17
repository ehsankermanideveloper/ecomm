import { Location } from 'iconsax-react'
import { Link } from '@/navigation'
import type { FC } from 'react'
import Modal from '../modals/modal'
import SelectLocation from '../selectLocation'
import { Button } from '../ui/button'
import Modal2 from '../modals/modal2'

interface ShowLocationProps {}

const ShowLocation: FC<ShowLocationProps> = ({}) => {
    return (
        <Modal2
            trigger={
                <Button
                    variant="ghost"
                    className="flex flex-row items-center gap-2"
                >
                    <Location className="h-6 w-6" />
                    USA, United Sta...
                </Button>
            }
            component={<SelectLocation />}
            className="z-[999] h-[100%] w-[100%] overflow-auto lg:h-[80%] lg:max-w-[60%]"
            modalName="New Address"
        />
    )
}
export default ShowLocation
