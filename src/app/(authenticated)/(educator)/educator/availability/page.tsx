
import EducatorAvailability from '@/components/educator-details/educator-availability'
import { getAvailability } from '@/utils/graphql/availability/action'

const EducatorAvailabilitypage = async () => {
  const res = await getAvailability()

  return <EducatorAvailability availabilityData={res.GetEducatorAvailability}/>

}

export default EducatorAvailabilitypage
