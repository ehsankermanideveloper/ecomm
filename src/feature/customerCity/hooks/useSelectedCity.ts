import { useCitiesCache } from './useCitiesCache'
import { useCustomerCityId } from './useCustomerCityId'

const useSelectedCity = () => {
    const cityId = useCustomerCityId()
    const { data: cities = [] } = useCitiesCache()

    const city = cities?.find((item) => item?.id === cityId)

    return { city }
}

export default useSelectedCity
